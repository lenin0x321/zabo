const axios = require('axios');
const cheerio = require('cheerio');
const puppeteer = require('puppeteer');

async function fetchSessionData(sessionApiUrl) {
  const res = await axios.get(sessionApiUrl, { timeout: 10000 });
  const $ = cheerio.load(res.data);
  const span = $('span.ext01JSONdiv').first();
  if (!span.length) throw new Error('No <span.ext01JSONdiv> found');
  const targetUrl = span.attr('href');
  const cookies = JSON.parse(span.text().trim());
  return { targetUrl, cookies };
}

function normalizeCookiesForPuppeteer(cookieList, domain) {
  return cookieList
    .filter(c => c.name && c.value)
    .map(c => ({
      name: c.name,
      value: c.value + '',
      domain: domain.replace(/^https?:\/\//, ''),
      path: c.path || '/',
      httpOnly: c.httpOnly || false,
      secure: c.secure || false,
      expires: c.expirationDate ? Math.floor(c.expirationDate) : undefined
    }));
}

let browser; // Reuse single browser instance

async function getBrowser() {
  if (!browser) {
    browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  }
  return browser;
}

/**
 * Reusable function for checking Udemy session status.
 * @param {string} sessionApiUrl
 * @returns {Promise<{status: number, Endpoint: string, active: boolean, message: string, cookies: any}>}
 */
async function checkUdemySession(sessionApiUrl) {
  try {
    const { targetUrl, cookies } = await fetchSessionData(sessionApiUrl);

    const browser = await getBrowser();
    const page = await browser.newPage();

    await page.setRequestInterception(true);
    page.on('request', req => {
      if (['image', 'stylesheet', 'font'].includes(req.resourceType())) {
        req.abort();
      } else {
        req.continue();
      }
    });

    await page.setViewport({ width: 400, height: 300 });

    const formattedCookies = normalizeCookiesForPuppeteer(cookies, targetUrl);
    await page.setCookie(...formattedCookies);
    await page.setJavaScriptEnabled(false);

    const response = await page.goto(targetUrl, {
      waitUntil: 'load',
      timeout: 20000
    });

    const status = response.status();
    const finalUrl = page.url();
    const active = status === 200 && finalUrl.startsWith(targetUrl);

    await page.close();

    return {
      status,
      Endpoint: finalUrl,
      active,
      message: active ? 'ACTIVE' : 'INACTIVE',
      cookies
    };
  } catch (err) {
    throw new Error(err.message);
  }
}

module.exports = { checkUdemySession };

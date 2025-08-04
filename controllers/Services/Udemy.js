const fs = require('fs');
const path = require('path');
const { checkUdemySession } = require('../../utils/SessionChecker');

exports.checksession_udemy = async (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, '../../API.json'), 'utf8');
        const apiData = JSON.parse(data);

        const motionArrayUrls = apiData['Udemy'];

        if (!motionArrayUrls || motionArrayUrls.length === 0) {
            return res.status(404).json({ msg: 'No MotionArray URLs found in API.json' });
        }

        let workingSession = null;

        for (const url of motionArrayUrls) {

            try {
                const session = await checkUdemySession(url);
                if (session && session.active === true) {
                    console.log('✅ Active session found at:', url);
                    workingSession = session;
                    break;
                } else {
                    console.log('⛔ Inactive session at:', url, 'Message:', session?.message || 'Unknown');
                }
            } catch (err) {
                console.log(`❌ Failed to fetch from ${url}:`, err.message);
                // Continue to next URL
            }
        }

        if (workingSession) {
            res.status(200).json( workingSession );
        } else {
            res.status(401).json({ msg: 'No active session found' });
        }

    } catch (err) {
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

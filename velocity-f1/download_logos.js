import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const teams = [
    { id: 'red-bull', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Red_Bull_Racing_-_2021_Logo.svg/600px-Red_Bull_Racing_-_2021_Logo.svg.png' },
    { id: 'ferrari', url: 'https://upload.wikimedia.org/wikipedia/sr/d/db/Scuderia_Ferrari_HP_logo_24.svg.png' },
    { id: 'mercedes', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Mercedes_AMG_Petronas_F1_Logo.svg/600px-Mercedes_AMG_Petronas_F1_Logo.svg.png' },
    { id: 'mclaren', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/66/McLaren_Racing_logo.svg/600px-McLaren_Racing_logo.svg.png' },
    { id: 'alpine', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Alpine_F1_Team_Logo.svg/600px-Alpine_F1_Team_Logo.svg.png' },
    { id: 'aston-martin', url: 'https://upload.wikimedia.org/wikipedia/it/thumb/7/7d/Aston_Martin_2024_Logo.svg/600px-Aston_Martin_2024_Logo.svg.png' },
];

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        };

        https.get(url, options, (res) => {
            if (res.statusCode === 200) {
                res.pipe(fs.createWriteStream(filepath))
                    .on('error', reject)
                    .once('close', () => resolve(filepath));
            } else {
                res.resume();
                reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
            }
        });
    });
};

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const main = async () => {
    const assetsDir = path.join(__dirname, 'src', 'assets', 'teams');
    if (!fs.existsSync(assetsDir)) {
        fs.mkdirSync(assetsDir, { recursive: true });
    }

    for (const team of teams) {
        try {
            const filepath = path.join(assetsDir, `${team.id}.png`);
            await downloadImage(team.url, filepath);
            console.log(`Downloaded: ${team.id}`);
            await sleep(2000); // Wait 2 seconds between downloads
        } catch (error) {
            console.error(`Failed to download ${team.id}:`, error.message);
        }
    }
};

main();

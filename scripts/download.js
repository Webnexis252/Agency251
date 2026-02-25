const fs = require('fs');
const https = require('https');
const http = require('http');
const path = require('path');

const downloads = [
  ...[
    "https://mubien.com/wp-content/uploads/2025/11/AVATRVX-Thumbnail-Web.webp",
    "https://mubien.com/wp-content/uploads/2025/05/YT_StageScreen-Thumbnail.webp",
    "https://mubien.com/wp-content/uploads/2024/04/Lifemed-IDCard-Horizontal.jpg",
    "https://mubien.com/wp-content/uploads/2024/02/FS-BoardingPass-Mockup.jpg",
    "https://mubien.com/wp-content/uploads/2025/09/Thumbnail-Web-2.webp",
    "https://mubien.com/wp-content/uploads/2023/04/infinix-thumbnail-web-2.jpg",
    "https://mubien.com/wp-content/uploads/2021/10/fenwaycenter-cover-home.jpg",
    "https://mubien.com/wp-content/uploads/2022/04/propercloth-cover-home.jpg",
    "https://mubien.com/wp-content/uploads/2024/08/TUL-home-thumb-3.jpg",
    "https://mubien.com/wp-content/uploads/2022/01/neara-cover-home.jpg"
  ].map((url, i) => ({
    url,
    dest: `public/images/${i + 1}${path.extname(url).split('?')[0]}`
  })),
  ...[
    "https://mubien.com/wp-content/uploads/2021/11/sceptersword-10.jpg",
    "https://mubien.com/wp-content/uploads/2022/07/Wildcatter-Behance-H-04.jpg",
    "https://mubien.com/wp-content/uploads/2021/10/fenwaycenter-cover-home.jpg",
    "https://mubien.com/wp-content/uploads/2021/11/kaos-14.jpg",
    "https://mubien.com/wp-content/uploads/2021/11/H-B-FR-04.jpg",
    "https://mubien.com/wp-content/uploads/2023/01/ikuzai-01.jpg",
    "https://mubien.com/wp-content/uploads/2022/01/Neara-Tote.jpg"
  ].map((url, i) => ({
    url,
    dest: `public/images/footer-${i + 1}${path.extname(url).split('?')[0]}`
  }))
];

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const client = url.startsWith('https') ? https : http;
    client.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

const run = async () => {
  for (const { url, dest } of downloads) {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    console.log(`Downloading ${url} to ${dest}...`);
    try {
      await download(url, dest);
    } catch (e) {
      console.error(`Failed to download ${url}:`, e);
    }
  }
  console.log("All downloads finished.");
};

run();

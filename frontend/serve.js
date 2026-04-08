const { join } = require('path');
const { readFileSync } = require('fs');
const http = require('http');

const PORT = process.env.PORT || 3000;
const DIST_DIR = join(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
};

function getFileExtension(filename) {
  return '.' + filename.split('.').pop();
}

function sendFile(res, filePath) {
  try {
    const ext = getFileExtension(filePath);
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    const content = readFileSync(filePath);
    
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'public, max-age=31536000, immutable',
    });
    res.end(content);
  } catch (e) {
    res.writeHead(404);
    res.end('Not Found');
  }
}

const server = http.createServer((req, res) => {
  let url = req.url;
  
  // Handle SPA routing - all routes go to index.html
  if (url === '/' || !url.includes('.')) {
    url = '/index.html';
  }
  
  const filePath = join(DIST_DIR, url);
  sendFile(res, filePath);
});

server.listen(PORT, () => {
  console.log(`\n🚀 SkillPath запущен!`);
  console.log(`\n📍 URL: http://localhost:${PORT}`);
  console.log(`\n💡 Для доступа из сети:`);
  console.log(`   • Узнайте свой IP: ipconfig getifaddr en0`);
  console.log(`   • Другой человек откроет: http://ВАШ_IP:${PORT}`);
  console.log(`   • Или используйте ngrok: ngrok http ${PORT}`);
  console.log(`\n⏹️  Остановить: Ctrl+C\n`);
});

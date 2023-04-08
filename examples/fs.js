const fs = require('fs');

fs.writeFileSync('demo.txt', 'node file system example\n');
const data = fs.readFileSync('demo.txt', 'utf8');
console.log('file content:', data);

fs.unlinkSync('demo.txt');
console.log('demo.txt removed');

/* Build a self-contained single-file version of EMBERLIGHT.
   Usage: node build.js
*/
const fs = require('fs');
const path = require('path');

const root = __dirname;
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>');

for (const name of ['engine', 'world', 'audio', 'game']) {
  const tag = '<script src="js/' + name + '.js"></script>';
  const js = fs.readFileSync(path.join(root, 'js', name + '.js'), 'utf8');
  if (js.includes('</script>')) throw new Error('JS contains </script>: ' + name);
  if (!html.includes(tag)) throw new Error('Missing tag: ' + tag);
  html = html.replace(tag, '<script>\n' + js + '\n</script>');
}
if (html.includes('href="style.css"') || html.includes('src="js/')) {
  throw new Error('External assets still referenced');
}
html = html.replace('</head>', '<!-- Single-file build. All art is procedural; no textures, models, or audio samples. -->\n</head>');

const outA = path.join(root, 'emberlight.html');
const outB = path.join(root, '余烬灯塔.html');
fs.writeFileSync(outA, html, 'utf8');
fs.writeFileSync(outB, html, 'utf8');
console.log('built', outA, (html.length / 1024).toFixed(1) + ' KB');
console.log('built', outB);

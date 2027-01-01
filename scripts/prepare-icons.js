// Decodes the base64 icon files in build/ into real icon files.
// The .png/.ico binaries cannot be stored in git through the text-only
// push flow, so the repo stores them as .b64 text and this script
// regenerates them. Runs automatically before every build (see the
// build scripts in package.json) and is safe to run by hand.
//
// build/icons/ holds the Linux hicolor set (16x16 through 512x512,
// resized from build/icon.png). electron-builder installs each size
// into /usr/share/icons/hicolor/<size>x<size>/apps/; a single loose
// icon.png lands in a 0x0 folder GNOME ignores, which is how the app
// ends up with a generic gear in the drawer.
const fs = require('fs');
const path = require('path');

function decode(src, dst) {
  const data = Buffer.from(fs.readFileSync(src, 'utf8').replace(/\s+/g, ''), 'base64');
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, data);
  console.log('Prepared ' + dst + ' (' + data.length + ' bytes)');
}

for (const name of ['icon.png', 'icon.ico']) {
  decode(path.join(__dirname, '..', 'build', name + '.b64'),
    path.join(__dirname, '..', 'build', name));
}

const iconsDir = path.join(__dirname, '..', 'build', 'icons');
for (const name of fs.readdirSync(iconsDir).filter(n => n.endsWith('.png.b64')).sort()) {
  decode(path.join(iconsDir, name), path.join(iconsDir, name.slice(0, -4)));
}

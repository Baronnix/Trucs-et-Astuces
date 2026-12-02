const fs = require('node:fs');
const path = require('node:path');
const { packager } = require('@electron/packager');

const root = path.resolve(__dirname, '..');
const appDir = path.join(__dirname, 'app');
const assets = ['index.html', 'styles.css', 'app.js', 'test-data.js', 'data-2years.json'];

async function build() {
    for (const asset of assets) {
        fs.copyFileSync(path.join(root, asset), path.join(appDir, asset));
    }

    const paths = await packager({
        dir: appDir,
        out: path.join(root, 'portable'),
        platform: 'win32',
        arch: 'x64',
        electronVersion: require('electron/package.json').version,
        asar: true,
        overwrite: false
    });
    const locales = path.join(paths[0], 'locales');
    for (const file of fs.readdirSync(locales)) {
        if (file.endsWith('.pak') && file !== 'fr.pak' && file !== 'en-US.pak') {
            fs.unlinkSync(path.join(locales, file));
        }
    }
    console.log(`Application créée : ${paths[0]}`);
}

build().catch(error => {
    console.error('Échec de la création de l’application :', error);
    process.exitCode = 1;
});

const { app, BrowserWindow, dialog, protocol } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

protocol.registerSchemesAsPrivileged([{
    scheme: 'budget',
    privileges: { standard: true, secure: true, supportFetchAPI: true }
}]);

if (app.isPackaged) {
    app.setPath('userData', path.join(path.dirname(process.execPath), 'data'));
}

const assets = {
    '/index.html': 'text/html; charset=utf-8',
    '/styles.css': 'text/css; charset=utf-8',
    '/app.js': 'text/javascript; charset=utf-8',
    '/test-data.js': 'text/javascript; charset=utf-8',
    '/data-2years.json': 'application/json; charset=utf-8'
};
let mainWindow;

app.whenReady().then(async () => {
    protocol.handle('budget', async request => {
        const url = new URL(request.url);
        const contentType = url.hostname === 'app' && assets[url.pathname];
        if (!contentType) return new Response('Not found', { status: 404 });

        try {
            const content = await fs.readFile(path.join(__dirname, url.pathname.slice(1)));
            return new Response(content, { headers: { 'Content-Type': contentType } });
        } catch (error) {
            console.error('Unable to load application file:', url.pathname, error);
            return new Response('Application file could not be loaded', { status: 500 });
        }
    });

    mainWindow = new BrowserWindow({
        width: 1280,
        height: 850,
        minWidth: 700,
        minHeight: 500,
        title: 'Budget Family',
        autoHideMenuBar: true,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
        }
    });
    mainWindow.webContents.on('will-navigate', (event, url) => {
        if (!url.startsWith('budget://app/')) event.preventDefault();
    });
    mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    mainWindow.on('closed', () => { mainWindow = null; });
    await mainWindow.loadURL('budget://app/index.html');
}).catch(error => {
    console.error('Unable to start Budget Family:', error);
    dialog.showErrorBox('Budget Family', `Impossible de démarrer l'application : ${error.message}`);
    app.quit();
});

app.on('window-all-closed', () => app.quit());

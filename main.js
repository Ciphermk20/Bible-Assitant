const { app, BrowserWindow, globalShortcut } = require('electron');
const path = require('path');

// Mute the dev-mode security warnings since this is an offline local app
process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true';

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 720,
        backgroundColor: '#000000',
        autoHideMenuBar: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.maximize();
    
    // Safely resolve the path to index.html regardless of how the app is launched
    win.loadFile(path.join(__dirname, 'index.html'));

    // Temporary: Open Developer Tools to help us catch any HTML/JS errors
    win.webContents.openDevTools();

    win.on('enter-full-screen', () => {
        globalShortcut.register('Escape', () => {
            win.setFullScreen(false);
        });
    });

    win.on('leave-full-screen', () => {
        globalShortcut.unregister('Escape');
    });
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
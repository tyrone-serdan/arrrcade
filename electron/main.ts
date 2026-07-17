import { app, BrowserWindow, ipcMain } from "electron";
import { fileURLToPath } from "node:url";
import path from "node:path";
import Store from "electron-store";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = path.join(__dirname, "..");
// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ │
// │ ├─┬ dist-electron
// │ │ ├── main.js
// │ │ └── preload.mjs
// │

export const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
export const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
export const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
	? path.join(process.env.APP_ROOT, "public")
	: RENDERER_DIST;

let win: BrowserWindow | null;
const userSettings = new Store({
	defaults: {
		gameFolders: [],
		scanOnStartup: false,
		steamGridDbKey: "",
	},
});

function createWindow() {
	const minWidth = 1024;
	const minHeight = 576;

	win = new BrowserWindow({
		// icon: path.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
		minWidth,
		minHeight,
		width: minWidth,
		height: minHeight,
		resizable: false,
		webPreferences: {
			preload: path.join(__dirname, "preload.mjs"),
		},
	});

	if (VITE_DEV_SERVER_URL) {
		win.loadURL(VITE_DEV_SERVER_URL);
	} else {
		win.loadFile(path.join(RENDERER_DIST, "index.html"));
	}
}

// next two funcs are just macos bull
app.on("window-all-closed", () => {
	if (process.platform !== "darwin") {
		app.quit();
	}
});

app.on("activate", () => {
	if (BrowserWindow.getAllWindows().length === 0) {
		createWindow();
	}
});

app.whenReady().then(() => {
	ipcMain.handle("store:get", (_event, key: string) => userSettings.get(key));
	ipcMain.handle("store:set", (_event, key: string, value: unknown) =>
		userSettings.set(key, value),
	);

	createWindow();
});

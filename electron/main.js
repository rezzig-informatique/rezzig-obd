const { app, BrowserWindow, session } = require("electron");
const path = require("path");

// Allow Web Serial / Web Bluetooth inside Electron
app.commandLine.appendSwitch("enable-experimental-web-platform-features");

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    backgroundColor: "#0b0f14",
    title: "REZZIG OBD",
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });

  const ses = win.webContents.session;
  ses.setPermissionCheckHandler((wc, permission, origin, details, cb) => {
    cb(["serial", "bluetooth", "bluetooth-pairing", "media", "geolocation"].includes(permission));
  });
  ses.setPermissionRequestHandler((wc, permission, cb, details) => {
    cb(["serial", "bluetooth", "bluetooth-pairing", "media", "geolocation"].includes(permission));
  });
  ses.on("select-serial-port", (event, portList, webContents, callback) => {
    event.preventDefault();
    const port = portList.find((p) => /usb|serial|ch340|cp210|ftdi|elm/i.test((p.displayName || "") + p.portName)) || portList[0];
    callback(port ? port.portId : "");
  });
  ses.on("select-bluetooth-device", (event, deviceList, callback) => {
    event.preventDefault();
    const dev = deviceList.find((d) => /obd|elm|vgate|vlink|veepeak|car/i.test(d.deviceName || "")) || deviceList[0];
    if (dev) callback(dev.deviceId);
    else callback("");
  });

  win.loadFile(path.join(__dirname, "..", "index.html"));
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());

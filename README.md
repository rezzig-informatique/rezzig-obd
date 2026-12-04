# REZZIG OBD v5.1.1 - Arabic car diagnostics

[**English**](README.md) | [العربية](README.ar.md)

A free, fully Arabic (RTL) car and truck diagnostic tool for any **ELM327** adapter (USB cable or Bluetooth) on OBD2/EOBD vehicles. Built from scratch on open standards (ISO 15031 / SAE J1979, public ELM327 docs). No paid software was copied or reverse-engineered.

## Running it

- **Browser (easiest):** open `index.html` in Chrome or Edge. USB works via Web Serial, Bluetooth via Web Bluetooth.
- **Windows 7/8:** Electron 22.3.27 package (last version supporting Win7), built by `build-windows.yml`.
- **Windows 10/11:** current Electron package, same workflow.
- **Android APK:** Capacitor with native Bluetooth LE, built by `build-android.yml`.
- **No car needed:** the "simulation mode" button starts a built-in ELM327 simulator with a virtual Peugeot, Renault, Mercedes, generic car or J1939 truck.

## Features

- Read and clear engine faults, pending faults, freeze frame, MIL status.
- Arabic description of 540 fault codes (generic + public Peugeot/Citroen, Renault/Dacia and Mercedes lists), offline searchable database tab.
- Repair hints for 65 common codes (general documented experience, not factory data).
- Live data: 40+ sensors, gauges, live graphs, compare two sensors, CSV recording, fuel estimate, 0-100 timer, night HUD, alarms, trip computer.
- Inspection readiness monitors with a verdict, plus a drive-cycle guide.
- Mode 06 component tests, VIN, calibration ID, CVN, fuel type.
- Diesel panel: DPF, EGR, turbo, rail pressure with explanations.
- One-click full scan that builds the report.
- Guided diagnostic assistant, 7 symptom scenarios (including pre-purchase used-car check).
- Truck mode SAE J1939: active faults (DM1) with Arabic SPN/FMI, live gauges, VIN and engine hours.
- Saved vehicles and history, backup import/export.
- Customer report: text, print/PDF, HTML file, WhatsApp share. Arabic voice readout.
- Installable offline (PWA). Custom OBD command tool.

## Honest limits

- Standard OBD2/EOBD covers **engine and emissions systems only** on most cars: petrol from 2001, diesel from 2004, some cars from 1998.
- Brand systems (Peugeot BSI, Renault UCH, ABS, airbags, gearbox, coding, actuator tests, wiring diagrams) need dealer tools and proprietary data. Not possible through a generic ELM327.
- Cheap "v2.1" ELM327 clones often fail on VIN and older protocols. A genuine v1.5 (PIC18F25K80) is better. J1939 needs a genuine v1.4 or newer.
- **Testing:** everything was tested only against the built-in simulator. It has **never been tried on a real adapter, car or truck.** The Android Bluetooth bridge is written but untested on a device.
- Brand fault code meanings come from public lists and can differ by model and year.

## Screenshots

![Connect](screenshots/shot-connect.png)
![Faults](screenshots/shot-dtc.png)
![Live data](screenshots/shot-live.png)
![Diesel DPF/EGR](screenshots/shot-diesel.png)
![Garage and history](screenshots/shot-garage.png)
![Readiness](screenshots/shot-ready.png)
![HUD](screenshots/shot-hud.png)
![Report](screenshots/shot-report.png)
![Diagnostic assistant](screenshots/shot-assist.png)
![Fault code database](screenshots/shot-dtcdb.png)
![J1939 trucks](screenshots/shot-j1939.png)

## Fault code sources (public)

- carcoding.app Mercedes P1 and Renault P1 lists
- autodiag-france.com PSA code list
- asfmotors.es Renault/dCi workshop notes
- Feature checklist: public pages of carscanner.info, autodata-group.com, forscan.org

## Build with GitHub Actions

Push this folder to a repo and run from the Actions tab:
- **build-windows**: artifacts `rezzig-obd-win7` and `rezzig-obd-win10-11` (portable exe + NSIS installer)
- **build-android**: artifact `rezzig-obd-apk` (app-debug.apk)

## License

MIT. Free to use and modify.

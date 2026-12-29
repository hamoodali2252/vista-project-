# VISSTA – desktop prototype v0.3.2 (Windows and macOS)

VISSTA is a visual spatial search assessment that runs fully offline on a Windows PC or a Mac. This is a working prototype for the HIT × Ono project, based on the spec "אפיון ראשוני שלב א" v0.3 and the instructors' manual "ViSSTA – introduction and user instructions". It is not a finished clinical system. [CHANGES.md](CHANGES.md) lists what changed in this version, in English and Hebrew.

## Run it

### Windows
1. Unzip `VISSTA-0.3.2-win.zip` anywhere, for example `C:\VISSTA`.
2. Double-click `VISSTA.exe`. If SmartScreen warns about an unknown publisher, click **More info**, then **Run anyway**.

### macOS
1. Download the zip that matches your Mac: `VISSTA-0.3.2-mac-AppleSilicon.zip` (M1, M2, M3, M4) or `VISSTA-0.3.2-mac-Intel.zip`. To check which one you have: Apple menu, then **About This Mac**.
2. Double-click the zip and drag `VISSTA.app` into **Applications**.
3. The app is not signed by an Apple developer account yet, so macOS blocks it the first time. To allow it, use either way:
   - Open **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to VISSTA.
   - Or open **Terminal** and run: `xattr -cr /Applications/VISSTA.app`

### Sign in
Use a sample examiner: **Dr. Admin, PIN 1234** or **Examiner, PIN 0000**. The app makes no network connections.

### Where things are saved

| What | Windows | Mac |
|---|---|---|
| Encrypted data (participants, sessions, trials) | `%APPDATA%\VISSTA\data\vissta-vault.json` | `~/Library/Application Support/VISSTA/data/` |
| PDF reports (saved automatically) | `Documents\VISSTA\Reports` | `Documents/VISSTA/Reports` |
| CSV exports | `Documents\VISSTA` | `Documents/VISSTA` |

To start over with fresh sample data, close the app and delete the `data` folder.

## Run and build from source

You need Node.js 20 or newer.

```
npm install
npm start           # open the app
npm run dist:win    # on Windows: installer and portable exe in dist/
npm run dist:mac    # on a Mac: .dmg and .zip for Intel and Apple Silicon in dist/
npm run dist:zip    # zips for both systems (works from Linux too)
```

Build the Windows installer on Windows and the Mac `.dmg` on a Mac. Signing with a real Apple or Windows certificate is a later step.

## Project structure

```
main.js        Electron main process: window, encrypted data file, CSV export, PDF reports (hidden window, saved automatically), screen kept awake, network blocked
preload.js     The only bridge from the page to the computer: readVault, writeVault, saveFile, makePdf, openPath, showInFolder, openFolder, sessionState, info
app/index.html The whole application: interface, assessment engine, scoring, encryption, report and PDF layouts
app/fonts/     Rubik font (Hebrew and Latin), bundled so the app works offline
CHANGES.md     What changed in this version
```

`app/index.html` is split into marked sections, and each section belongs to one of the three student modules.

| Section | What it does | Module |
|---|---|---|
| UI language | All interface text in English and Hebrew (`L`) | C |
| protocol, stimuli, participant texts | `PROTOCOLS`, `DEV_PROTOCOLS` (dementia, stroke: in development), `KEYSETS`, `STD` settings, `STIM`, instruction texts `IT` | A |
| pseudo-randomization | `buildSequence`: 192 trials = 3 × 4 loads × present/absent × 8 areas, no more than 3 of the same in a row. A fixed order uses one seed for everyone | A |
| scoring | `stats`, `score`: accuracy, errors, no response, mean and median RT, misses, false alarms, all breakdowns | B |
| encrypted vault | AES-256-GCM data key, wrapped for each examiner PIN (PBKDF2), saved after every trial | B |
| trial record | `record()`: the spec 9.3 fields plus the area name and QC flags | B |
| views | New assessment (3 steps), patient summary, Participants (with progress over time), Results report with tabs, System | C |
| PDF documents | `reportDoc`: patient summary, examiner summary, full report with raw data | C |
| assessment engine | `startAssessment`, `trial`: fixation, stimulus, keys or mouse buttons, practice, blocks, examiner keys, abort, crash recovery | A |

## Keys during a session

| Key | Action |
|---|---|
| Chosen "Yes" key (default ←, or left mouse button) | Target present |
| Chosen "No" key (default →, or right mouse button) | Target absent |
| Space bar | Examiner: continue past instruction screens |
| R | Examiner: repeat practice, offered only below 70% |
| Ctrl+S | Examiner: continue after a break between blocks |
| Ctrl+Q | Examiner: stop. Ctrl+Q again ends the session as aborted; Space goes back |

## Not done yet

- Approved instruction texts; Arabic and Russian.
- The research team's stimulus images.
- Dementia and stroke protocols (shown as "in development").
- Touch screen input (discussed, not in this version).
- Code signing, an `.xlsx` export, and timing validation on the hospital PCs.

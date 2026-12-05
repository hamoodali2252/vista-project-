# VISSTA, local desktop prototype (v0.2.0)

VISSTA is a visual spatial search assessment that runs fully offline on a Windows PC. This is a working prototype for the HIT × Ono project, built from the spec "אפיון ראשוני שלב א" v0.3. It is not a finished clinical system.

## Run it on Windows (no install)

1. Unzip `VISSTA-win-x64.zip` anywhere, for example `C:\VISSTA`.
2. Double-click `VISSTA.exe`. If Windows SmartScreen warns about an unknown publisher, choose **More info**, then **Run anyway**. The exe is not code-signed yet.
3. Sign in with a sample examiner: **Dr. Admin, PIN 1234**, or **Examiner, PIN 0000**.

The app makes no network connections, and the page itself blocks all of them.

Where things are saved:

| What | Where |
|---|---|
| Encrypted data (participants, sessions, trials) | `%APPDATA%\VISSTA\data\vissta-vault.json`, plus a `.bak` copy of the previous version |
| CSV and PDF exports | `Documents\VISSTA` (you choose the name in a Save dialog) |

To start over with fresh sample data, close the app and delete `%APPDATA%\VISSTA\data`.

## Run from source (for the developers)

You need Node.js 20 or newer.

```
npm install
npm start          # opens the app
npm run dist       # on Windows: builds dist\VISSTA Setup 0.2.0.exe (installer) and a portable exe
npm run dist:zip   # builds a zip of the app folder
```

Build the installer on a Windows machine. Building from Linux or macOS needs Wine to stamp the exe icon and version info.

## Project structure

```
main.js        Electron main process: the window, storage file, export dialogs, PDF, keeping the screen awake, network blocking
preload.js     The only bridge from the page to the PC: readVault, writeVault, saveFile, savePdf, openFolder, sessionState, info
app/index.html The whole application: interface, assessment engine, scoring, encryption
app/fonts/     Rubik font (Hebrew and Latin), bundled so the app works offline
package.json   Dependencies and build settings (electron-builder)
```

`app/index.html` is split into clearly marked sections. Each section maps to one of the three student modules.

| Section in index.html | What it does | Module |
|---|---|---|
| UI language | All interface text in English and Hebrew (`L`) | C |
| protocol, stimuli, participant-facing texts | `PROTOCOLS`, `STIM` manifest, instruction texts `IT`. Data, not code | A |
| pseudo-randomization | `buildSequence`: 192 trials = 3 × 4 loads × present/absent × 8 zones, with no more than 3 of the same presence or load in a row. `layout` places the items on a 16×8 grid | A |
| scoring | `stats` and `score`: % correct, errors and no response; mean and median RT; misses and false alarms; all the breakdowns in spec 10.2 | B |
| encrypted vault | AES-256-GCM data key, wrapped separately for each examiner PIN (PBKDF2). `save()` writes after every trial | B |
| trial record | `record()`: exactly the fields in spec 9.3, plus QC flags | B |
| checks | Refresh rate, timer resolution, screen size, stimuli, storage | C |
| views | The New assessment wizard, Participants, Results report, System | C |
| assessment engine | `startAssessment` and `trial`: fixation, stimulus, arrow keys, practice, blocks, examiner keys, abort and crash recovery | A |

## Examiner keys during a session

| Key | Action |
|---|---|
| → | Target present |
| ← | Target absent |
| 5 (top row) | Continue past instruction screens |
| R | Repeat practice, offered only if accuracy is under 70% |
| Ctrl+S | Continue after a break between blocks |
| Ctrl+Q | Stop. Press Ctrl+Q again to end the session as aborted, or 5 to go back |

## Not done yet (next steps)

- Replace the draft instruction texts with the approved wording; add Arabic and Russian.
- Use the approved stimulus image files from the research team, loaded through the manifest.
- Export Excel (.xlsx) files; CSV already opens in Excel.
- Code-sign the exe, test on the actual hospital PC, and run the timing validation from spec 11.1.
- Move storage to SQLite (with SQLCipher) if the data grows, and add cloud sync in the next phase.

# VISSTA – Visual Spatial Search Task

A rebuild of VISSTA, a computerized assessment of visual-spatial attention, for the HIT × Ono project. This repository holds a working prototype (v0.3.2) that runs offline on **Windows and macOS**.

## ⬇️ Download the app

**[Latest release: download here](https://github.com/hamoodali2252/vista-project-/releases/latest)**

Under **Assets**, pick the file for your computer:

| Computer | File |
|---|---|
| Windows | `VISSTA-0.3.2-win.zip` |
| Mac with Apple chip (M1, M2, M3, M4) | `VISSTA-0.3.2-mac-AppleSilicon.zip` |
| Older Mac with Intel chip | `VISSTA-0.3.2-mac-Intel.zip` |

**Windows:** unzip, open the folder and double-click `VISSTA.exe`. If SmartScreen warns, click **More info → Run anyway**.

**Mac:** unzip and drag `VISSTA.app` into **Applications**. The first time, macOS blocks it because it isn't signed by an Apple developer account yet: open **System Settings → Privacy & Security** and click **Open Anyway** (or run `xattr -cr /Applications/VISSTA.app` in Terminal).

Sign in with a sample examiner: **Dr. Admin, PIN `1234`** or **Examiner, PIN `0000`**. The app works without internet.

## 📄 Documents

- [`docs/`](docs/): the instructors' manual in Hebrew and English, with the "[In the app]" lines filled in.
- [`code/CHANGES.md`](code/CHANGES.md): what changed in each version, in English and Hebrew.

## 💻 Code

The source is in [`code/`](code/). See [`code/README.md`](code/README.md) for how to run and build it, where data is saved, and how the code splits into three modules.

```
cd code
npm install
npm start
```

---

<div dir="rtl">

## הורדת האפליקציה

**[הגרסה האחרונה: להורדה כאן](https://github.com/hamoodali2252/vista-project-/releases/latest)**

תחת **Assets** בוחרים את הקובץ המתאים: `win` ל-Windows, `mac-AppleSilicon` ל-Mac עם שבב M, `mac-Intel` ל-Mac ישן.

- **Windows:** פותחים את ה-zip ולוחצים פעמיים על `VISSTA.exe`. אם מופיעה אזהרה: **מידע נוסף ← הפעל בכל זאת**.
- **Mac:** פותחים את ה-zip וגוררים את `VISSTA.app` לתיקיית **Applications**. בפעם הראשונה: **הגדרות מערכת ← פרטיות ואבטחה ← לפתוח בכל זאת**.

כניסה עם בודק לדוגמה: **Dr. Admin, קוד `1234`**. המדריכים בעברית ובאנגלית נמצאים בתיקייה [`docs/`](docs/).

</div>

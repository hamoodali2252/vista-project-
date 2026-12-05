# VISSTA – Visual Spatial Search Task

A rebuild of VISSTA, a computerized tool for assessing visual spatial attention. It is a joint project of HIT and Ono, and this repository holds a working prototype (v0.2.0) that runs locally on a Windows PC, offline.

## ⬇️ Download the app (Windows)

**[Download VISSTA from Google Drive](https://drive.google.com/drive/folders/1H9IfkOpUnrAK3PfKNtx67LwtCsfqeJwE?usp=sharing)**

1. Download the app's zip file from the Drive folder. Google may say the file is too large to scan for viruses; click **Download anyway**.
2. Unzip it anywhere, for example `C:\VISSTA`.
3. Open the unzipped folder and double-click **`VISSTA.exe`**. Nothing needs to be installed.
4. If Windows SmartScreen warns about an unknown publisher, click **More info**, then **Run anyway**. The app is not code-signed yet.
5. Sign in with a sample examiner: **Dr. Admin, PIN `1234`**, or **Examiner, PIN `0000`**.

The app works without internet. Data is saved encrypted in `%APPDATA%\VISSTA\data`, and exports go to `Documents\VISSTA`.

## 📖 Guide

[`VISSTA-guide-he.pdf`](VISSTA-guide-he.pdf) is a Hebrew guide to every screen and tab, with screenshots.

## 💻 Code

The source code is in the [`code/`](code/) folder. See [`code/README.md`](code/README.md) for how to run and build it, how the code is organized, and how it splits into three modules (engine, data and scoring, examiner app).

```
cd code
npm install
npm start
```

---

<div dir="rtl">

## הורדת האפליקציה (Windows)

**[להורדת VISSTA מ-Google Drive](https://drive.google.com/drive/folders/1H9IfkOpUnrAK3PfKNtx67LwtCsfqeJwE?usp=sharing)**

1. מורידים את קובץ ה-zip של האפליקציה מתיקיית ה-Drive. אם Google אומר שהקובץ גדול מדי לסריקת וירוסים, לוחצים **Download anyway**.
2. פותחים את ה-zip בכל מקום במחשב.
3. נכנסים לתיקייה שנפתחה ולוחצים פעמיים על **`VISSTA.exe`**. לא צריך להתקין כלום.
4. אם Windows מזהיר על מפרסם לא מוכר, לוחצים **מידע נוסף** ואז **הפעל בכל זאת**.
5. נכנסים עם בודק לדוגמה: **Dr. Admin, קוד `1234`**, או **Examiner, קוד `0000`**.

המדריך המלא בעברית: [`VISSTA-guide-he.pdf`](VISSTA-guide-he.pdf). הקוד נמצא בתיקייה [`code/`](code/).

</div>

# What changed in VISSTA 0.3.2

- **Patient summary with a graph.** As the instructors asked, the patient sees a general summary only: one bar showing correct answers, errors and no response (%), and the average response time of correct answers for Feature and Conjunction. The same graph is in the patient summary PDF. The examiner can switch it off in step 3. The full-screen end page now only says thank you.

## עברית
- **סיכום למטופל עם גרף.** כמו שהמנחים ביקשו, המטופל רואה רק סיכום כללי: פס אחד של תשובות נכונות, שגיאות וללא תגובה (באחוזים), וזמן התגובה הממוצע בתשובות נכונות ב-Feature וב-Conjunction. אותו גרף מופיע ב-PDF של הסיכום למטופל. הבודק/ת יכול/ה לכבות אותו בשלב 3. מסך הסיום במסך מלא אומר עכשיו רק תודה.

---

# What changed in VISSTA 0.3.1

- **Space bar instead of 5.** The examiner presses the Space bar to continue instruction screens, to go back after Ctrl+Q and to finish. Space can no longer be chosen as an answer key.
- **Bigger, clearer examiner hint.** The hint now sits in its own white label under the test area, in larger text, so it never covers the stimuli.
- **"Start a new assessment" button.** On the patient's end screen (asks for the PIN, so a patient cannot open other records) and at the top of every report, plus "New assessment, same participant".

## עברית
- **מקש רווח במקום 5.** הבודק/ת לוחץ/ת על מקש הרווח כדי להמשיך במסכי ההוראות, לחזור אחרי Ctrl+Q ולסיים. אי אפשר לבחור יותר ברווח כמקש תשובה.
- **רמז בודק/ת גדול וברור יותר.** הרמז מופיע עכשיו בתווית לבנה משלו מתחת לאזור המבחן, בטקסט גדול יותר, ולא מסתיר אף פעם את הגירויים.
- **כפתור "התחלת הערכה חדשה".** במסך הסיום של המטופל (מבקש קוד PIN, כדי שמטופל לא יוכל לפתוח תיקים אחרים) ובראש כל דוח, יחד עם "הערכה חדשה לאותו נבדק".

---

# What changed in VISSTA 0.3.0

Based on the instructors' feedback on the prototype and their manual "ViSSTA – introduction and user instructions".

## English

### Changed
- **Response keys swapped.** Left = Yes (target present), Right = No (absent), as in the instructors' manual. All instruction screens and key pictures follow the chosen keys.
- **Feature always first, then Conjunction.** This is the default and is marked "Recommended". The "Conjunction, then Feature" option was removed.
- **8 named screen areas.** Upper left outer, upper left inner, upper right inner, upper right outer, and the same four for the lower half. The names appear in the report, the PDF and the CSV (`target_area`).
- **Full results are for the examiner only.** After the test the patient sees a short summary; the full report needs the examiner's PIN ("Clinician view").

### Added
- **Dementia and Stroke (אירוע מוחי) protocols, marked "(in development)".** They are visible but cannot be selected. Dementia was also added to the diagnosis list, and "שבץ" was renamed "אירוע מוחי".
- **First and last name.** Stored encrypted and shown as "M. Ali". Names are never in CSV files. In PDFs the full name is optional, for the examiner's copy only.
- **Response keys per examinee.** Arrow keys, mouse buttons (left = Yes, right = No), or two keyboard keys of the examiner's choice. The choice is saved with the session and shown on the report.
- **Minimal patient summary.** "Well done!", plus the overall score if the examiner leaves "Show the participant their score" ticked. No diagnosis words and no detailed numbers.
- **Automatic PDF.** When a session ends, the full report is saved to `Documents/VISSTA/Reports` with no dialog. The report shows "Open PDF", "Show in folder" and a "Download again" link.
- **PDF options.** Full report with raw data, examiner summary, or patient summary (no name); header details, graphs and the full name can be switched on or off.
- **Report tabs.** Screen areas, distractors, condition, target presence, combined.
- **Progress over time.** The participant page has a chart and table of accuracy and mean RT for each session, Feature and Conjunction separately.
- **Recommended settings panel.** Full set, random order, 3000/4500 ms, 300 ms gap, screen changes after a response, sound off. Locked; an admin can unlock them, and reports from changed settings are marked "Non-standard settings". A fixed order (the same for everyone) is available.
- **Mac version** (Intel and Apple Silicon) next to the Windows version.
- **The manual's "[In the app: ___]" lines** are filled in, in Hebrew and English.

### Not included
- Touch screen input: discussed, left out of this round.

## עברית

### מה שינינו
- **החלפת מקשי התגובה.** שמאל = כן (יש מטרה), ימין = לא (אין מטרה), כמו במדריך של המנחים. כל מסכי ההוראות ותמונות המקשים מותאמים למקשים שנבחרו.
- **תמיד Feature קודם, ואחריו Conjunction.** זו ברירת המחדל והיא מסומנת "מומלץ". האפשרות "Conjunction ואחריו Feature" הוסרה.
- **8 אזורי מסך עם שמות.** שמאל-עליון חיצוני, שמאל-עליון פנימי, ימין-עליון פנימי, ימין-עליון חיצוני, ואותם ארבעה בחצי התחתון. השמות מופיעים בדוח, ב-PDF וב-CSV (`target_area`).
- **התוצאות המלאות רק לבודק/ת.** אחרי המבחן המטופל רואה סיכום קצר; הדוח המלא דורש את קוד ה-PIN ("תצוגת קלינאי").

### מה הוספנו
- **פרוטוקולים לדמנציה ולאירוע מוחי, מסומנים "(בפיתוח)".** הם מוצגים אבל אי אפשר לבחור בהם. דמנציה נוספה גם לרשימת האבחנות, ו"שבץ" שונה ל"אירוע מוחי".
- **שם פרטי ושם משפחה.** נשמרים מוצפנים ומוצגים כ-"M. Ali". השמות לא נכנסים לקובצי CSV. ב-PDF השם המלא הוא לבחירה, רק לעותק של הבודק/ת.
- **מקשי תגובה לכל נבדק.** מקשי חצים, לחצני עכבר (שמאלי = כן, ימני = לא), או שני מקשי מקלדת לבחירת הבודק/ת. הבחירה נשמרת עם המפגש ומופיעה בדוח.
- **סיכום מינימלי למטופל.** "כל הכבוד!", והציון הכללי אם הבודק/ת משאיר/ה את "להציג לנבדק את הציון בסוף" מסומן. בלי מילים אבחוניות ובלי מספרים מפורטים.
- **PDF אוטומטי.** בסוף המפגש הדוח המלא נשמר בתיקייה `Documents/VISSTA/Reports` בלי חלון שמירה. בדוח מופיעים "פתיחת PDF", "הצגה בתיקייה" וקישור "להורדה שוב".
- **אפשרויות PDF.** דוח מלא עם נתונים גולמיים, סיכום לבודק/ת, או סיכום למטופל (בלי שם); אפשר להפעיל או לכבות פרטי כותרת, גרפים ושם מלא.
- **לשוניות בדוח.** אזורי מסך, מסיחים, תנאי, נוכחות מטרה, משולב.
- **מעקב לאורך זמן.** בדף הנבדק יש גרף וטבלה של דיוק וזמן תגובה ממוצע בכל מפגש, בנפרד ל-Feature ול-Conjunction.
- **פאנל הגדרות מומלצות.** הסט המלא, סדר אקראי, 3000/4500 ms, מרווח 300 ms, החלפת מסך אחרי תגובה, צליל כבוי. נעול; מנהל יכול לפתוח לעריכה, ודוחות עם הגדרות שונות מסומנים "הגדרות לא סטנדרטיות". יש גם אפשרות לסדר קבוע (זהה לכולם).
- **גרסה ל-Mac** (Intel ו-Apple Silicon) לצד גרסת Windows.
- **שורות "[באפליקציה: ___]" במדריך** מולאו, בעברית ובאנגלית.

### מה לא נכלל
- מסך מגע: דיברנו עליו, והוא לא בסבב הזה.

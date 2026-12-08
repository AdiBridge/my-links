# CLAUDE.md

דף קישורים אישי בעברית (`lang="he"`, `dir="rtl"`).

## כללים

- **קבצים פשוטים בלבד:** HTML, CSS וJavaScript. בלי framework, בלי שלב build ובלי חבילות npm חדשות. ‏`serve` (devDependency) משמש רק להרצה מקומית דרך `npm start`.
- **נתיבים יחסיים בלבד** (`./style.css`, `./src/app.js`, `./data/links.js`). האתר יפורסם תחת תת־נתיב בGitHub Pages, ולכן אסור להשתמש בנתיב שמתחיל ב`/`.
- **נתונים רק דרך `getLinks()`** מתוך `src/data/links.js`. אין לייבא את `mockLinks` או לקרוא נתונים בשום מקום אחר. בעתיד `getLinks()` תביא את הנתונים משרת.
- הסקריפט נטען כmodule: `<script type="module" src="./src/app.js">`.
- כל העיצוב ב`style.css`. הצבע הראשי במשתנה `--accent`, עם ערכה בהירה וכהה. ברוחב 360px אסור שתהיה גלילה לרוחב.
- להציג נתונים בעזרת `textContent` ו`createElement`, לא `innerHTML`.
- לא להפעיל שרת ולא להריץ פקודות git אלא אם ביקשו במפורש.

# הקישורים שלי

דף קישורים אישי בעברית, בHTML, בCSS ובJavaScript פשוטים, בלי framework ובלי שלב build.
הנתונים כרגע הם נתוני דמה (`src/data/links.js`).

## הרצה

```bash
npm install
npm start
```

`npm start` מריץ את `serve .` ומדפיס כתובת מקומית (בדרך כלל `http://localhost:3000`). פותחים אותה בדפדפן.

> אי אפשר לפתוח את `index.html` ישירות מהקובץ (`file://`), כי הדף טוען את הסקריפט כES module, והדפדפן חוסם את זה בלי שרת.

## מבנה

- `index.html`: הדף
- `style.css`: כל העיצוב (צבע ראשי ב`--accent`, ערכת צבעים בהירה וכהה)
- `src/app.js`: כרטיסים, חיפוש, סינון לפי קטגוריה, העתקה ומצב כהה
- `src/data/links.js`: נתוני דמה ו`getLinks()`

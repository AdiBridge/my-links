// נתוני דמה (mock data) בלבד.
// באפליקציה אמיתית, getLinks() תביא את הקישורים מהשרת, והשרת יקרא אותם ממסד נתונים.
// שאר הקוד קורא קישורים רק דרך getLinks(), ולכן אפשר להחליף את המימוש בלי לגעת בממשק.

export const mockLinks = [
  {
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org/he/",
    category: "לימוד",
    description: "התיעוד המקיף ביותר לHTML, לCSS ולJavaScript.",
  },
  {
    title: "JavaScript.info",
    url: "https://javascript.info/",
    category: "לימוד",
    description: "מדריך מודרני לJavaScript, מהבסיס ועד נושאים מתקדמים.",
  },
  {
    title: "web.dev",
    url: "https://web.dev/learn",
    category: "לימוד",
    description: "קורסים חינמיים על ביצועים, נגישות ועיצוב רספונסיבי.",
  },
  {
    title: "Visual Studio Code",
    url: "https://code.visualstudio.com/",
    category: "כלים",
    description: "עורך קוד פופולרי עם מגוון רחב של הרחבות.",
  },
  {
    title: "Can I use",
    url: "https://caniuse.com/",
    category: "כלים",
    description: "בדיקה אילו יכולות של הדפדפן נתמכות ואיפה.",
  },
  {
    title: "Regex101",
    url: "https://regex101.com/",
    category: "כלים",
    description: "בדיקה והסבר של ביטויים רגולריים בזמן אמת.",
  },
  {
    title: "Stack Overflow",
    url: "https://stackoverflow.com/questions/tagged/javascript",
    category: "קהילה",
    description: "שאלות ותשובות של מפתחים מכל העולם.",
  },
  {
    title: "GitHub Discussions",
    url: "https://github.com/orgs/community/discussions",
    category: "קהילה",
    description: "דיונים של הקהילה בGitHub על כלים ופרויקטים.",
  },
  {
    title: "Dev.to",
    url: "https://dev.to/",
    category: "קהילה",
    description: "פוסטים ומאמרים שמפתחים כותבים על הניסיון שלהם.",
  },
  {
    title: "Google Drive",
    url: "https://drive.google.com/",
    category: "אישי",
    description: "אחסון, ניהול ושיתוף קבצים ומסמכים."
  },
  {
    title: "Google Calendar",
    url: "https://calendar.google.com/",
    category: "אישי",
    description: "ניהול פגישות, אירועים ומשימות."
  },
  {
    title: "Gmail",
    url: "https://mail.google.com/",
    category: "אישי",
    description: "ניהול ושליחת הודעות דואר אלקטרוני."
  },
];

export async function getLinks() {
  return mockLinks;
}

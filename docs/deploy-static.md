# העלאה כאתר סטטי (uPress)

הענף הזה מייצא את האתר לקבצים (`npm run build` יוצר את התיקייה `out/`). אין שרת, ולכן:

- הטופס לא שומר פניות. הוא בודק את הנתונים בדפדפן ופותח WhatsApp עם הפרטים מוכנים, והגולש שולח אותם למספר המועדון.
- אין לוח ניהול (`/admin`) ואין `/api`.
- הקישורים `?interest=...&region=...` ממלאים את השדות בדפדפן.

## העלאה

1. `npm run build`
2. מעלים את **תוכן** התיקייה `out/` (לא את התיקייה עצמה) לשורש האתר, מעל הקבצים הקיימים.
3. הגדרת `NEXT_PUBLIC_SITE_URL=https://padeltech.co.il` בזמן הבנייה (ברירת המחדל כבר זהה).

## הפניות בשרת (nginx)

כדאי להוסיף, כדי שגם בלי JavaScript יהיה redirect אמיתי:

```nginx
location = / { return 301 /he/; }
location ~ ^/en/(what-is-padel|court-dimensions|build-a-court|build-courts-israel|faq|about)/?$ { return 302 /he/$1/; }
```

בלי ההגדרה הזו האתר עובד עדיין: אותם עמודים קיימים כדפי הפניה עם meta refresh וקישור.

## אחרי העלאה

- לפתוח `https://padeltech.co.il/he/faq/` ו-`https://padeltech.co.il/sitemap.xml` ולוודא שהכתובות מתחילות ב-`https://padeltech.co.il`.
- להגיש את `sitemap.xml` ב-Google Search Console וב-Bing Webmaster.

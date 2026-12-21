import React from 'react'

export default function About() {
    return (
        <div style={{ maxWidth: '600px', margin: '3rem auto', textAlign: 'center' }}>
            <h2>אודות הפרויקט</h2>
            <p>
                זהו פרויקט לימודי שנבנה במסגרת קורס React.
                <br />
                מטרת הפרויקט היא לתרגל ניווט צד-לקוח (SPA) באמצעות הספרייה
                <strong> React Router v6.4+ (Data API)</strong>.
            </p>
            <p>
                העיצוב נבנה בהשראת העולם של מלחמת הכוכבים, תוך שימוש ב-CSS מודרני.
            </p>
        </div>
    )
}

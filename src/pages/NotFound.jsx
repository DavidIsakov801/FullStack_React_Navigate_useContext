import { Link } from 'react-router';


export default function NotFound() {
    return (
        <div className="not-found-container">
            <h2>404</h2>
            <h3>הדף שחיפשת עבר לצד האפל...</h3>
            <p>נראה שהכתובת שהזנת שגויה או שהדף הוסר.</p>

            {/* שימוש בכפתור המעוצב לחזרה */}
            <div style={{ marginTop: '2rem' }}>
                <Link to="/" className="back-btn">
                    חזרה למקום בטוח (דף הבית)
                </Link>
            </div>
        </div>
    )
}

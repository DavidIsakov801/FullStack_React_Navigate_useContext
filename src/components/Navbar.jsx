import { NavLink } from 'react-router';


export default function Navbar() {
    return (
        <nav>
            {/* אנו משתמשים ב-backticks כדי להוסיף את הקלאס active באופן דינמי */}
            <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                בית
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                אודות
            </NavLink>
            <NavLink to="/characters" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                דמויות
            </NavLink>
        </nav>
    );
}
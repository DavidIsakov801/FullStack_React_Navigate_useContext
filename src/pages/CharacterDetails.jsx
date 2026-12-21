import { useParams, Link } from 'react-router';
import { StarWarsContext } from '../context/StarWarsContext';
import { useContext } from 'react';

export default function CharacterDetails() {
    const { id } = useParams();
    const { characters, loading } = useContext(StarWarsContext);

    if (loading) {
        return <p>טוען נתונים...</p>;
    }

    const character = characters.find((c) => String(c.id) === String(id));

    if (!character) {
        return (
            <div className="not-found-container">
                <h2>שגיאה 404</h2>
                <p>דמות לא נמצאה.</p>
                <Link to="/characters" className="back-btn">חזרה לרשימה</Link>
            </div>
        );
    }

    const affiliationsText = Array.isArray(character.affiliations)
        ? character.affiliations.join(" ").toLowerCase()
        : "";

    const sideBadge = affiliationsText.includes("jedi") ||
        affiliationsText.includes("rebel") ||
        affiliationsText.includes("resistance")
        ? { label: "Light Side", className: "badge-light" }
        : affiliationsText.includes("sith") ||
            affiliationsText.includes("empire") ||
            affiliationsText.includes("first order")
            ? { label: "Dark Side", className: "badge-dark" }
            : { label: "Neutral", className: "badge-neutral" };

    return (
        <div className="details-card">
            <h1>{character.name}</h1>
            <span className={`side-badge ${sideBadge.className}`}>
                {sideBadge.label}
            </span>
            {(typeof character.image === "string" && character.image.trim() !== "") && (
                <div className="details-image">
                    <img src={character.image} alt={character.name} />
                </div>
            )}

            {character.mass !== "" && character.mass !== null && character.mass !== undefined && (
                <div className="details-mass">
                    <h3>משקל (mass)</h3>
                    <span className="stat-chip">{character.mass}</span>
                </div>
            )}

            {character.height !== "" && character.height !== null && character.height !== undefined && (
                <div className="details-height">
                    <h3>גובה (height)</h3>
                    <span className="stat-chip">{character.height}</span>
                </div>
            )}

            {character.homeworld !== "" && character.homeworld !== null && character.homeworld !== undefined && (
                <div className="details-homeworld">
                    <h3>עולם בית (homeworld)</h3>
                    <span className="stat-chip">{character.homeworld}</span>
                </div>
            )}

            {character.affiliations?.length > 0 && (
                <div className="details-affiliations">
                    <h3>שיוכים (Affiliations)</h3>
                    <ul>
                        {character.affiliations.map((affiliation, index) => (
                            <li key={`${affiliation}-${index}`}>{affiliation}</li>
                        ))}
                    </ul>
                </div>
            )}
            <Link to="/characters" className="back-btn">
                חזרה לרשימה
            </Link>
        </div>
    );
}

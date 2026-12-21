import { useContext, useMemo, useState } from "react";
import { Link } from "react-router";
import { StarWarsContext } from "../context/StarWarsContext";
import Search from "../components/Search";

// Normalize API values because fields like homeworld can be strings, arrays, or missing
function normalizeFieldValue(value) {
  if (!value) return "";
  if (Array.isArray(value)) {
    return value.filter(Boolean).join(", ");
  }
  return String(value).trim();
}

export default function Characters() {
  // Read global characters list and loading flag from Context
  const { characters, loading } = useContext(StarWarsContext);

  // Local filter states controlled by the sidebar
  const [selectedGender, setSelectedGender] = useState("all");
  const [selectedSpecies, setSelectedSpecies] = useState("all");
  const [selectedHomeworld, setSelectedHomeworld] = useState("all");

  // Build unique dropdown options dynamically from fetched characters
  const filterOptions = useMemo(() => {
    const genders = new Set();
    const speciesList = new Set();
    const homeworlds = new Set();

    for (const char of characters) {
      const gender = normalizeFieldValue(char.gender);
      const species = normalizeFieldValue(char.species);
      const homeworld = normalizeFieldValue(char.homeworld);

      if (gender) genders.add(gender);
      if (species) speciesList.add(species);
      if (homeworld) homeworlds.add(homeworld);
    }

    return {
      genders: Array.from(genders).sort(),
      species: Array.from(speciesList).sort(),
      homeworlds: Array.from(homeworlds).sort(),
    };
  }, [characters]);

  // Filter characters before rendering cards
  const filteredCharacters = useMemo(() => {
    return characters.filter((char) => {
      const gender = normalizeFieldValue(char.gender);
      const species = normalizeFieldValue(char.species);
      const homeworld = normalizeFieldValue(char.homeworld);

      const matchesGender =
        selectedGender === "all" || gender === selectedGender;
      const matchesSpecies =
        selectedSpecies === "all" || species === selectedSpecies;
      const matchesHomeworld =
        selectedHomeworld === "all" || homeworld === selectedHomeworld;

      return matchesGender && matchesSpecies && matchesHomeworld;
    });
  }, [characters, selectedGender, selectedSpecies, selectedHomeworld]);

  // Show a loading indicator while the initial API request is in flight
  if (loading) {
    return <p>טוען נתונים...</p>;
  }

  return (
    <div className="characters-page">
      {/* Right column in RTL: search bar on top + filter sidebar underneath */}
      <div className="characters-sidebar-col">
        <div className="characters-search">
          <Search />
        </div>

        <aside className="characters-filters">
          <h2>סינון</h2>

          <label>
            מגדר (Gender)
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
            >
              <option value="all">הכל</option>
              {filterOptions.genders.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
          </label>

          <label>
            גזע (Species)
            <select
              value={selectedSpecies}
              onChange={(e) => setSelectedSpecies(e.target.value)}
            >
              <option value="all">הכל</option>
              {filterOptions.species.map((species) => (
                <option key={species} value={species}>
                  {species}
                </option>
              ))}
            </select>
          </label>

          <label>
            עולם בית (Homeworld)
            <select
              value={selectedHomeworld}
              onChange={(e) => setSelectedHomeworld(e.target.value)}
            >
              <option value="all">הכל</option>
              {filterOptions.homeworlds.map((homeworld) => (
                <option key={homeworld} value={homeworld}>
                  {homeworld}
                </option>
              ))}
            </select>
          </label>

          {/* Quick reset button for convenience */}
          <button
            type="button"
            onClick={() => {
              setSelectedGender("all");
              setSelectedSpecies("all");
              setSelectedHomeworld("all");
            }}
          >
            איפוס סינון
          </button>
        </aside>
      </div>

      {/* Left column in RTL: heading + filtered character cards */}
      <main className="characters-main">
        <h1>רשימת הדמויות</h1>

        <div className="characters-grid">
          {filteredCharacters.length > 0 ? (
            filteredCharacters.map((char) => (
              <Link
                key={char.id}
                to={`/characters/${char.id}`}
                className="character-card"
              >
                <img src={char.image} alt={char.name} />
                <h3>{char.name}</h3>
              </Link>
            ))
          ) : (
            <p>לא נמצאו דמויות התואמות לסינון.</p>
          )}
        </div>
      </main>
    </div>
  );
}
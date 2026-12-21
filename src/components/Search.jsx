import { useState, useContext } from "react";
import { StarWarsContext } from "../context/StarWarsContext";
import { useNavigate } from "react-router";

export default function Search() {
  //searching query
  const [query, setQuery] = useState("");
  //getting the characters
  const { characters } = useContext(StarWarsContext);
  const normalizedQuery = query.trim().toLowerCase();
  const navigate = useNavigate();

  //check in the characters array if the query exists in the character's name
  let wantedCharacter = null;
  if (normalizedQuery !== "") {
    wantedCharacter = characters.find((char) =>
      char.name?.toLowerCase().includes(normalizedQuery)
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (wantedCharacter) {
      navigate(`/characters/${wantedCharacter.id}`);
      setQuery("");
    }

  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>חיפוש</label>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }} />
        <button type="submit">שלח</button>
      </form>

      {normalizedQuery !== "" && (
        <div>
          {wantedCharacter ? (
            <div
              onClick={() => {
                navigate(`/characters/${wantedCharacter.id}`);
                setQuery("");
              }}
              style={{ cursor: "pointer" }}
            >
              <img src={wantedCharacter.image} alt={wantedCharacter.name} />
              <p>{wantedCharacter.name}</p>
            </div>
          ) : (
            <p>לא נמצא</p>
          )}
        </div>
      )}
    </div>
    )
}
import { useState, useEffect, createContext } from "react";

//creating new context
export const StarWarsContext = createContext()

//creating StarWarsProvider component which recieving 'children'
export default function StarWarsProvider({ children }) {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);

    //loading the data one time
    async function fetchCharacters() {
        try {
            const response = await fetch("https://akabab.github.io/starwars-api/api/all.json");
            const data = await response.json();
            setCharacters(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching characters:', error);
        }
    }
    useEffect(() => {
        fetchCharacters();
    }, [])


    const value = {
        characters,
        loading
    }

    return (
        <StarWarsContext.Provider value={value}>
            {children}
        </StarWarsContext.Provider>
    )
}
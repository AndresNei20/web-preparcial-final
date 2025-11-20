export const fetchRickAndMortyCharacters = async() => {
    const res = await fetch("https://rickandmortyapi.com/api/character")

    if(!res.ok){
        throw new Error("Failed to fetch characters from Rick and Morty API")
    }

    const data = await res.json()

    return data.results.slice(0,20)
}
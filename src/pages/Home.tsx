import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCharacter,
  setCharacters,
  setSearchTerm,
  type Character,
} from "../redux/slices/charactersSlice";
import { fetchRickAndMortyCharacters } from "../api/fetchRickAndMorty";
import { useNavigate } from "react-router-dom";
import SearchInput from "../components/SearchInput";
import CharacterCard from "../components/CharacterCard";
import type { AppDispatch, RootState } from "../redux/store";

const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { items, searchTerm } = useSelector(
    (state: RootState) => state.characters
  );
  const userType = useSelector((state: RootState) => state.auth.userType);
  const isAdmin = userType === "admin";

  useEffect(() => {
    if (items.length === 0) {
        <p>Loading...</p>

      fetchRickAndMortyCharacters()
        .then((apiCharacters) => {
          const mapped: Character[] = apiCharacters.map((character: Character) => ({
            id: character.id,
            name: character.name,
            status: character.status,
            species: character.species,
            image: character.image,
            isLocal: false,
          }));

          dispatch(setCharacters(mapped));
        })
        .catch(() => setError("Error al cargar personajes"))
        .finally(() => setLoading(false));
    }
  }, [dispatch, items.length]);

  const filtered = items.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Personajes Rick & Morty</h1>

      <SearchInput
        value={searchTerm}
        onChange={(value) => dispatch(setSearchTerm(value))}
      />

      {isAdmin && (
        <div style={{ marginBottom: "1rem" }}>
          <button onClick={() => navigate("/create")}>Crear personaje</button>
        </div>
      )}

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}
      >
        {filtered.map((character: Character) => (
          <CharacterCard
            key={character.id}
            character={character}
            isAdmin={isAdmin}
            onEdit={() => navigate(`/edit/${character.id}`)}
            onDelete={() => dispatch(deleteCharacter(character.id))}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;

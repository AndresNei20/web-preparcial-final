import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    image?: string;
    isLocal?: boolean;
}

export interface CharactersState {
    items: Character[];
    searchTerm: string;
}

const initialState: CharactersState = {
    items: [],
    searchTerm: "",
}

const charactersSlice = createSlice({
    name: "charactersSlice",
    initialState,
    reducers: {
        setCharacters: (state, action: PayloadAction<Character[]>) => {
            state.items = action.payload;
        },
        addCharacter: (state, action: PayloadAction<Character>) => {
            state.items = [...state.items, action.payload];
        },
        updateCharacter: (state, action: PayloadAction<Character>) => {
            state.items = state.items.map((character) => character.id === action.payload.id ? action.payload : character);
        },
        deleteCharacter: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter((character) => character.id !== action.payload);
        },
        setSearchTerm: (state, action: PayloadAction<string>) => {
            state.searchTerm = action.payload;
        }
    }
})

export const { setCharacters, addCharacter, updateCharacter, deleteCharacter, setSearchTerm } = charactersSlice.actions;
export default charactersSlice.reducer;
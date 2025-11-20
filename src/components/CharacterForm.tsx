import { useState, type FormEvent } from "react";
import type { Character } from "../redux/slices/charactersSlice";

interface CharacterFormProps {
    initialValues?: Partial<Character>;
    onSubmit: (values: { name: string, status: string, species: string}) => void
}
const CharacterForm: React.FC<CharacterFormProps> = ({ initialValues, onSubmit }) => {
    const [name, setName] = useState(initialValues?.name || '');
    const [status, setStatus] = useState(initialValues?.status || '');
    const [species, setSpecies] = useState(initialValues?.species || '');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit({ name, status, species });
    }


    return(
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
                <label>Status:</label>
                <input type="text" value={status} onChange={(e) => setStatus(e.target.value)} required />
            </div>
            <div>
                <label>Species:</label>
                <input type="text" value={species} onChange={(e) => setSpecies(e.target.value)} required />
            </div>
            <button type="submit">Submit</button>
        </form>
    )

} 

export default CharacterForm;
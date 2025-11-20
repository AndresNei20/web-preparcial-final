import type { Character } from "../redux/slices/charactersSlice";

interface CharacterCardProps{
    character: Character;
    isAdmin: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, isAdmin, onEdit, onDelete }) => {
    return(
        <div>
            {character.image && <img src={character.image} alt={character.name} style={{ width: '100%', borderRadius: '6px' }} />}
            <h3>{character.name}</h3>
            <p>Status: {character.status}</p>
            <p>Species: {character.species}</p>

            {character.isLocal && <span>(Local Character)</span>}

            {
                isAdmin && (
                    <div>
                        <button onClick={onEdit}>Edit</button>
                        <button onClick={onDelete}>Delete</button>
                    </div>
                )
            }
        </div>
    )
}

export default CharacterCard;
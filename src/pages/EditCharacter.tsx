import { useDispatch, useSelector } from "react-redux";
import CharacterForm from "../components/CharacterForm"
import { useNavigate, useParams } from "react-router-dom";
import type { RootState } from "../redux/store";
import { updateCharacter, type Character } from "../redux/slices/charactersSlice";

export const EditCharacter = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { id } = useParams<{ id: string}>();

    const character = useSelector((state: RootState) => state.characters.items.find((character: Character) => character.id === Number(id)))

    if(!character){
        return <div>Character not found</div>
    }

    const handleSubmit = (values:{name: string, status: string, species: string}) => {
        const updated: Character = {
            ...character,
            ...values,
        }

        dispatch(updateCharacter(updated))
        navigate("/")
    }

  return (
    <div>
        <h1>Edit Character</h1>
        <CharacterForm initialValues={character} onSubmit={handleSubmit} />
    </div>
  )
}

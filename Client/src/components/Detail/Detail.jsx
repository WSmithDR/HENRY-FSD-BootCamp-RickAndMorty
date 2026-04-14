import { useParams } from "react-router-dom"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchChardById } from "../../redux/actions/actions"

const Detail = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const character = useSelector(state => state.myCharacters.find(c => c.id === Number(id)))

    useEffect(() => {
        if (!character) {
            dispatch(fetchChardById(id))
        }
    }, [id])

    return(
        <div>
            {
                character && <div>
                    <p><strong>Name: </strong>{character.name}</p>
                    <p><strong>Status: </strong>{character.status}</p>
                    <p><strong>Species: </strong>{character.species}</p>
                    <p><strong>Gender: </strong>{character.gender}</p>
                    <p><strong>Origin: </strong>{character.origin}</p>
                    <img src={character.image} alt={character.name} />
                </div>
            }
        </div>
    )
}

export default Detail
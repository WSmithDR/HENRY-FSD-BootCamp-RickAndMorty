const URL = `https://rickandmortyapi.com/api/character`
const axios = require("axios")
const { Character, User } = require("../config/DB_connection")

const getCharById = async (request, response) => {
    try {
        if(!request.user){
            return response.status(401).json({error: "Authentication is required!"})
        }

        const user = await User.findByPk(request.user.id)

        if(!user){
            return response.status(404).json({error:"User was not found!"})
        }

        const {id} = request.params

        const {data} = await axios(`${URL}/${id}`)

        const [newChar] = await Character.findOrCreate({
            where: { id: data.id },
            defaults: {
                name: data.name,
                species: data.species,
                origin: data.origin.name,
                image: data.image,
                gender: data.gender,
                status: data.status
            }
        })

        return response.status(200).json(newChar)

    } catch (error) {
        response.status(500).json(error)
    }
}

module.exports = getCharById
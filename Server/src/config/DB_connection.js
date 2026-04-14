const { Sequelize } = require(`sequelize`)
const CharacterModel = require("./../Models/Character")
const UserModel = require("./../Models/User")
const UserCharacterModel = require("./../Models/UserCharacter")
const { dbUser, dbPassword, dbHost, dbName } = require("./env")



const sequelize = new Sequelize(`postgres://${dbUser}:${dbPassword}@${dbHost}/${dbName}`,
    { logging: false, native: false }
)

const test_db_connection = async () => {
    try {
        await sequelize.authenticate()
        console.log("Db connection stablished")
    } catch (error) {
        console.error("Error", error)
    }
}

test_db_connection()


CharacterModel(sequelize)
UserModel(sequelize)
UserCharacterModel(sequelize)

//Puse un script para verifir la conexion a la base de datos

const { User, Character, UserCharacter } = sequelize.models
console.log("sequelize models: ", sequelize.models)
User.belongsToMany(Character, { through: UserCharacter, timestamps: false })
Character.belongsToMany(User, { through: UserCharacter, timestamps: false })

module.exports = {
    User,
    Character,
    UserCharacter,
    conn: sequelize
}

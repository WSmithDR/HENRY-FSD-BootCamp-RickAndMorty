const { DataTypes } = require("sequelize");


module.exports = (sequelize) => sequelize.define(
    "UserCharacter", {
    isFavorite: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
    },{timestamps: false}
)
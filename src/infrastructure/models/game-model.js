import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const gameModel = sequelize.define("game", {
    idGame: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idGame',
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'name',
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'description',
    }, 
    gender: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'gender',
    },
    platform: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'platform',
    },

},
{
    tableName: 'game', 
}
);

export default gameModel;
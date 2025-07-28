import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const gameManagerModel = sequelize.define("gameManager", {
    idGameManager: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idGameManager',
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'title',
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'status',
    },
    maxPlayers: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'maxPlayers',
    }
},
{
    tableName: 'gameManager',
    timestamps: true,
    updatedAt: false,
});

export default gameManagerModel;
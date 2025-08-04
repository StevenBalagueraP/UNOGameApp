import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

export const playerGameManagerModel = sequelize.define("playerGameManager", {
    idPlayerGameManager: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idPlayerGameManager',
    },
    idGameRule: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'idGameRule',
        references: {
            model: 'gameRule', 
            key: 'idGameRule',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    idUser: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'idUser',
        references: {
            model: 'user', 
            key: 'idUser',
        },
    }
},
{
    tableName: 'playerGameManager',
    timestamps: false,
});
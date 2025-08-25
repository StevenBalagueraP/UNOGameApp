import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const userCardModel = sequelize.define("userCard", {
    idUserCard: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idUserCard',
    },
    idPlayerGameManager: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'idPlayerGameManager',
        references: {
            model: 'playerGameManager', 
            key: 'idPlayerGameManager',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    idCard: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'idCard',
        references: {
            model: 'card', 
            key: 'idCard',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    }
},
{
    tableName: 'userCard',
});

export default userCardModel;
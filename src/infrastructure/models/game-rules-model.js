import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const gameRuleModel = sequelize.define("gameRule", {
    idGameRule: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idGameRule',
    },
    idGameManager: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'idGameManager',
        references: {
            model: 'gameManager', 
            key: 'idGameManager',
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
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
    },
    rules: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'rules',
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "WAITING",
        field: 'status',
    },
    currentPlayer: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        field: 'currentPlayer',
    }
},
{
    tableName: 'gameRule',
    timestamps: true,
    updatedAt: false,
});

export default gameRuleModel;
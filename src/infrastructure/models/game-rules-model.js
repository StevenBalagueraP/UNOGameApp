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
    rules: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'rules',
    }
},
{
    tableName: 'gameRule',
    timestamps: true,
    updatedAt: false,
});

export default gameRuleModel;
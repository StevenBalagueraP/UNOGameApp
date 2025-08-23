import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const cardModel = sequelize.define("card", {
    idCard: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idCard',
    },
    color: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'color',
    },
    value: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'value',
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
    amount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0, 
        field: 'amount',
    },
},
{
    tableName: 'card',
    timestamps: true,
    updatedAt: false,
});

export default cardModel;
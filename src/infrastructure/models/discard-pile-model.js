import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const discardPileModel = sequelize.define("discardPile", {
    idDiscardPile: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idDiscardPile',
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
    tableName: 'discardPile',
    timestamps: true,
    updatedAt: false,
});

export default discardPileModel;
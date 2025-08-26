import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const userCardModel = sequelize.define("userCard", {
    idUserCard: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idUserCard',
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
        onDelete: 'CASCADE',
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
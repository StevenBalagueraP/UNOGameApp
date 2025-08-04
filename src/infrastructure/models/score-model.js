import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const scoreModel = sequelize.define("score", {
    idScore: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idScore',
    },
    score: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'score',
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
},
{
    tableName: 'score',
    timestamps: true,
}
);

export default scoreModel;

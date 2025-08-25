import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const turnHistoryModel = sequelize.define("turnHistory", {
    idTurnHistory: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idTurnHistory',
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
    action: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'action',
    },
},
{
    tableName: 'turnHistory',
    timestamps: true,
});

export default turnHistoryModel;
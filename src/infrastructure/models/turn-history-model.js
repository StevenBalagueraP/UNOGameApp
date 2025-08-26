import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const turnHistoryModel = sequelize.define("turnHistory", {
    idTurnHistoryModel: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idTurnHistoryModel',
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
    },
    action: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'action',
    }
},
{
    tableName: 'turnHistory',
    timestamps: false,
});

export default turnHistoryModel;
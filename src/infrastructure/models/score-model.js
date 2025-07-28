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
    idPlayer: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'idPlayer',
        references: {
            model: 'player', 
            key: 'idPlayer',
        },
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
    }
},
{
    tableName: 'score',
    timestamps: true,
}
);

export default scoreModel;

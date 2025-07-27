import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const playerModel = sequelize.define("player", {
    idPlayer: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idPlayer',
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'name',
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'age',
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: 'email',
    }
},
{
    tableName: 'player', 
    timestamps: true,
    updatedAt: false,
}
);
export default playerModel;
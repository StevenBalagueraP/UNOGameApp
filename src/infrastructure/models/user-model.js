import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const userModel = sequelize.define("user", {
    idUser: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'idUser',
    },
    userName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'userName',
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: 'email',
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'password',
    }
},
{
    tableName: 'user', 
});

export default userModel;

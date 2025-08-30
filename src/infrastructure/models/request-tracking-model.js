import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize.js";

const requestTrackingModel = sequelize.define("requestTracking", {
    idTracking: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "idTracking"
    },
    endpointAccess: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "endpointAccess"
    },
    requestMethod: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "requestMethod"
    },
    statusCode: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "statusCode"
    },
    responseTimeMs: {
        type: DataTypes.FLOAT,
        allowNull: false,
        field: "responseTimeMs"
    },
    timestamp: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: "timestamp"
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: "userId",
        references: {
            model: "user",
            key: "idUser"
        }
    }
}, {
    tableName: "requestTracking",
    timestamps: false
});

export default requestTrackingModel;

import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
    class Game extends Model {
        static associate(models){

        }
    }
    Game.init({
        idGame: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        }, 
        gender: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        platform: {
            type: DataTypes.STRING,
            allowNull: false,
        },   
        },
        {
        sequelize,
        modelName: 'Game',
        tableName: 'games',
        timestamps: true,
        }
    );
    return Game;
}
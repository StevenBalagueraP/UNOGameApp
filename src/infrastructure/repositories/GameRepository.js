import { IGameRepository } from "../../domain/repositories/IGameRepository.js";
import { Game } from "../../domain/entities/Game.js";

export class GameRepository extends IGameRepository {
    constructor(gameModel){
        super();
        this.gameModel = gameModel;
    }
    async createGame(game) {
        const addGame = await this.gameModel.create({
            name: game.name,
            description: game.description,
            gender: game.gender,
            platform: game.platform
        });
        return new Game(addGame.dataValues);
    }
    async getGameById(idGame) {
        const game = await this.gameModel.findOne({
            where: { idGame }
        });
        if (!game) {
            return null;
        }
        return new Game(game.dataValues);
    }
    async updateGameById(idGame, gameData) {
        const [updatedRows] = await this.gameModel.update(gameData, {
          where: { idGame }
        });
      
        if (updatedRows === 0) return null;
      
        const updatedGame = await this.getGameById(idGame);
        return new Game(updatedGame);
    }
    async deleteGameById(idGame) {
        const deletedRows = await this.gameModel.destroy({
            where: { idGame }
        });
        return deletedRows > 0;
    }
    async patchGameById(idGame, description) {
        const [updatedRows] = await this.gameModel.update(
            { description },
            {
                where: { idGame }
            }
        );
        if (updatedRows === 0) return null;
        const updatedGame = await this.getGameById(idGame);
        return new Game(updatedGame);
    }
    

}
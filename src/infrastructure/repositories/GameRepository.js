import { IGameRepository } from "../../domain/repositories/IGameRepository.js";
import { Game } from "../../domain/entities/Game.js";

export class GameRepository extends IGameRepository {
    constructor(gameModel, Game){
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
}
export class CreateGameUseCase {
    constructor(gameRepository) {
        this.gameRepository = gameRepository;
    }
    async execute(gameData) {
        return await this.gameRepository.createGame(gameData);
    }
}
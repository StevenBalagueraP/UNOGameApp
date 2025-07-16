export class UpdateGameUseCase {
    constructor(gameRepository) {
        this.gameRepository = gameRepository;
    }

    async execute(idGame, gameData) {
        if (!idGame || !gameData) {
            throw new Error('Missing required fields: idGame or gameData');
        }

        return await this.gameRepository.updateGameById(idGame, gameData);
    }
}
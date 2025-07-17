export class GetGameByIdUseCase {
    constructor(gameRepository) {
        this.gameRepository = gameRepository;
    }
    async execute(idGame) {
        if (!idGame) {
            const error = new Error("Game ID is required");
            error.status = 400;
            throw error;
        }
        const getGame = await this.gameRepository.getGameById(idGame);
        if (!getGame) {
            const error = new Error("Game not found");
            error.status = 404;
            throw error;
        }
        return getGame;
    }
}
export class PatchGameUseCase {
    constructor(gameRepository) {
        this.gameRepository = gameRepository;
    }
    async execute(patchGameDTO) {
        const { idGame, description } = patchGameDTO;
        if (!idGame || !description) {
            const error = new Error("Missing required fields: idGame or description");
            error.status = 400;
            throw error;
        }
        const updatedGame = await this.gameRepository.patchGameById(idGame, description);
        if (!updatedGame) {
            const error = new Error("Game not found or could not be updated");
            error.status = 404;
            throw error;
        }
        return updatedGame;
    }
}
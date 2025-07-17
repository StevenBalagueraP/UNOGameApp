export class DeleteGameUseCase {
    constructor(gameRepository) {
        this.gameRepository = gameRepository;
    }

    async execute(deleteGameDTO) {
        const { idGame } = deleteGameDTO;
        if (!idGame) {
            const error = new Error("Game ID is required");
            error.status = 400;
            throw error;
        }
        const deleted = await this.gameRepository.deleteGameById(idGame);
        if (!deleted) {
            const error = new Error("Game not found or could not be deleted");
            error.status = 404;
            throw error;
        }
        return { message: "Game deleted successfully" };
    }
}
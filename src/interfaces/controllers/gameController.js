export function createGameController(createGameUseCase, CreateGameDTO, Game) {
    return async function (req, res) {
        try {
            const gameData = req.body;
            const createGameDTO = new CreateGameDTO(gameData);
            const game = new Game(createGameDTO);

            const createdGame = await createGameUseCase.execute(game);
            res.status(201).json(createdGame);
        } catch (error) {
            console.error("Error creating game:", error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    };
}
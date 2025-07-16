export function createGameController(createGameUseCase, GameResponseDTO, Game) {
    return async function (req, res, next) {
        try {
            const gameData = req.body;
            const createGameDTO = new GameResponseDTO(gameData);
            const game = new Game(createGameDTO);

            const createdGame = await createGameUseCase.execute(game);
            res.status(201).json(createdGame);
        } catch (error) {
            console.error("Error creating game:", error);
            next(error);
        }
    };
}

export function getGameByIdController(getGameByIdUseCase, GameResponseDTO, Game) {
    return async function (req, res, next) {
        try {
            const {idGame} = req.params;
            const getGame = await getGameByIdUseCase.execute(idGame);
            const gameResponseDTO = new GameResponseDTO(getGame);
            const game = new Game(gameResponseDTO);
            res.status(200).json(game);
        }
        catch (error) {
            next(error);
        }
    }
}
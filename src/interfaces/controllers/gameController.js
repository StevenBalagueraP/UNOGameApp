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

export function updateGameByIdController(updateGameUseCase, GameResponseDTO, Game) {
    return async function (req, res, next) {
        try {
            const {idGame} = req.params;
            const gameData = req.body;
            const gameDataWithId = {idGame, ...gameData};
            const gameResponseDTO = new GameResponseDTO(gameDataWithId);
            const game = new Game(gameResponseDTO);

            const updatedGame = await updateGameUseCase.execute(idGame, game);
            res.status(200).json(updatedGame);
        } catch (error) {
            console.error("Error updating game:", error);
            next(error);
        }
    };
}

export function deleteGameByIdController(deleteGameUseCase, DeleteGameDTO) {
    return async function (req, res, next) {
        try {
            const {idGame} = req.params;
            const deleteResponseDTO = new DeleteGameDTO({idGame});
            await deleteGameUseCase.execute(deleteResponseDTO);
            res.status(204).send();
        } catch (error) {
            console.error("Error deleting game:", error);
            next(error);
        }
    };
}

export function patchGameByIdController(patchGameUseCase, PatchGameDTO) {
    return async function (req, res, next) {
        try {
            const {idGame} = req.params;
            const {description} = req.body;
            const patchGameDTO = new PatchGameDTO({idGame, description});
            const updatedGame = await patchGameUseCase.execute(patchGameDTO);
            res.status(200).json(updatedGame);
        } catch (error) {
            console.error("Error patching game:", error);
            next(error);
        }
    };
}
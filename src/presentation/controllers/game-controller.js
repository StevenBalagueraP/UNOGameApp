export function makeCreateGameController({ createGameLogic }) {
    return async function createGameController(req, res, next) {
        const result = await createGameLogic(req.body);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(201).json(result.value);
    };
}

export function makeGetGameByIdController({ getGameByIdLogic }) {
    return async function getGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const game = await getGameByIdLogic(gameId);
        if (!game.ok) {
            return next({
                status: game.status,
                message: game.error || game.message || "Unknown error"
            });
        }
        return res.status(200).json(game.value);
    };
}

export function makeUpdateGameByIdController({ updateGameByIdLogic }) {
    return async function updateGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const updatedGame = await updateGameByIdLogic(gameId, req.body);
        if (!updatedGame.ok) {
            return next({
                status: updatedGame.status,
                message: updatedGame.error || updatedGame.message || "Unknown error"
            });
        }
        return res.status(200).json(updatedGame.value);
    };
}

export function makeDeleteGameByIdController({ deleteGameByIdLogic }) {
    return async function deleteGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const deletedGame = await deleteGameByIdLogic(gameId);
        if (!deletedGame.ok) {
            return next({
                status: deletedGame.status,
                message: deletedGame.error || deletedGame.message || "Unknown error"
            });
        }
        return res.status(204).send(); 
    };
}

export function makePatchGameByIdController({ patchGameByIdLogic }) {
    return async function patchGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const updatedGame = await patchGameByIdLogic(gameId, req.body.description);
        if (!updatedGame.ok) {
            return next({
                status: updatedGame.status,
                message: updatedGame.error || updatedGame.message || "Unknown error"
            });
        }
        return res.status(200).json(updatedGame.value);
    };
}

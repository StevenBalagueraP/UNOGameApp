export function makeCreateGameController({ createGameLogic }) {
    return async function createGameController(req, res, next) {
        const result = await createGameLogic(req.body);
        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message
            });
        }
        return res.status(201).json(result.value);
    };
}

export function makeGetGameByIdController({ getGameByIdLogic }) {
    return async function getGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const game = await getGameByIdLogic(gameId);
        if (game.isLeft) {
            const error = game.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message 
            });
        }
        return res.status(200).json(game.value);
    };
}

export function makeUpdateGameByIdController({ updateGameByIdLogic }) {
    return async function updateGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const updatedGame = await updateGameByIdLogic(gameId, req.body);
        if (updatedGame.isLeft) {
            const error = updatedGame.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message
            });
        }
        return res.status(200).json(updatedGame.value);
    };
}

export function makeDeleteGameByIdController({ deleteGameByIdLogic }) {
    return async function deleteGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const deletedGame = await deleteGameByIdLogic(gameId);
        if (deletedGame.isLeft) {
            const error = deletedGame.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message
            });
        }
        return res.status(204).send(); 
    };
}

export function makePatchGameByIdController({ patchGameByIdLogic }) {
    return async function patchGameByIdController(req, res, next) {
        const gameId = req.params.id;
        const updatedGame = await patchGameByIdLogic(gameId, req.body.description);
        if (updatedGame.isLeft) {
            const error = updatedGame.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message
            });
        }
        return res.status(200).json(updatedGame.value);
    };
}

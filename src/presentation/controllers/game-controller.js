export function makeCreateGameController({ createGameLogic }) {
    return async function createGameController(req, res, next) {
        try {
        const result = await createGameLogic(req.body);
        res.status(201).json(result);
        } catch (error) {
        next(error); 
        }
    };
}

export function makeGetGameByIdController({ getGameByIdLogic }) {
    return async function getGameByIdController(req, res, next) {
        try {
            const gameId = req.params.id;
            const game = await getGameByIdLogic(gameId);
            res.status(200).json(game);
        } catch (error) {
            next(error); 
        }
    };
}

export function makeUpdateGameByIdController({ updateGameByIdLogic }) {
    return async function updateGameByIdController(req, res, next) {
        try {
            const gameId = req.params.id;
            const updatedGame = await updateGameByIdLogic(gameId, req.body);
            res.status(200).json(updatedGame);
        } catch (error) {
            next(error); 
        }
    };
}

export function makeDeleteGameByIdController({ deleteGameByIdLogic }) {
    return async function deleteGameByIdController(req, res, next) {
        try {
            const gameId = req.params.id;
            await deleteGameByIdLogic(gameId);
            res.status(204).send(); 
        } catch (error) {
            next(error); 
        }
    };
}

export function makePatchGameByIdController({ patchGameByIdLogic }) {
    return async function patchGameByIdController(req, res, next) {
        try {
            const gameId = req.params.id;
            const updatedGame = await patchGameByIdLogic(gameId, req.body.description);
            res.status(200).json(updatedGame);
        } catch (error) {
            next(error); 
        }
    };
}

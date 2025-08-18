export function makeCreateGameManagerController({ createGameManagerLogic }) {
    return async function createGameManagerController(req, res, next) {
        const gameManagerData = req.body;
        const newGameManager = await createGameManagerLogic(gameManagerData);
        if (newGameManager.isLeft){
            const error = newGameManager.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message || "Unknown error"
            });
        }
        return res.status(201).json(newGameManager.value);
    }
}

export function makeGetGameManagerByIdController({ getGameManagerByIdLogic }) {
    return async function getGameManagerByIdController(req, res, next) {
        const gameManagerId = req.params.id;
        const gameManager = await getGameManagerByIdLogic(gameManagerId);
        if (gameManager.isLeft) {
            const error = gameManager.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message || "Unknown error"
            });
        }
        return res.status(200).json(gameManager.value);
    };
}

export function makeUpdateGameManagerController({ updateGameManagerLogic }) {
    return async function updateGameManagerController(req, res, next) {
        const gameManagerId = req.params.id;
        const updatedGameManager = await updateGameManagerLogic(gameManagerId, req.body);
        if (updatedGameManager.isLeft) {
            const error = updatedGameManager.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message || "Unknown error"
            });
        }
        return res.status(200).json(updatedGameManager.value);
    };
}

export function makeDeleteGameManagerController({ deleteGameManagerLogic }) {
    return async function deleteGameManagerController(req, res, next) {
        const gameManagerId = req.params.id;
        const deletedGameManager = await deleteGameManagerLogic(gameManagerId);
        if (deletedGameManager.isLeft) {
            const error = deletedGameManager.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message || "Unknown error"
            });
        }
        return res.status(204).send(); 
    };
}
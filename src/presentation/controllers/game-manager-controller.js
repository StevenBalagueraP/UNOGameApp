export function makeCreateGameManagerController({ createGameManagerLogic }) {
    return async function createGameManagerController(req, res, next) {
        const gameManagerData = req.body;
        const newGameManager = await createGameManagerLogic(gameManagerData);
        if (!newGameManager.ok) {
            return next({
                status: newGameManager.status,
                message: newGameManager.error || newGameManager.message || "Unknown error"
            })
        }
        return res.status(201).json(newGameManager.value);
    }
}

export function makeGetGameManagerByIdController({ getGameManagerByIdLogic }) {
    return async function getGameManagerByIdController(req, res, next) {
        const gameManagerId = req.params.id;
        const gameManager = await getGameManagerByIdLogic(gameManagerId);
        if (!gameManager.ok) {
            return next({
                status: gameManager.status,
                message: gameManager.error || gameManager.message || "Unknown error"
            });
        }
        return res.status(200).json(gameManager.value);
    };
}

export function makeUpdateGameManagerController({ updateGameManagerLogic }) {
    return async function updateGameManagerController(req, res, next) {
        const gameManagerId = req.params.id;
        const updatedGameManager = await updateGameManagerLogic(gameManagerId, req.body);
        if (!updatedGameManager.ok) {
            return next({
                status: updatedGameManager.status,
                message: updatedGameManager.error || updatedGameManager.message || "Unknown error"
            });
        }
        return res.status(200).json(updatedGameManager.value);
    };
}

export function makeDeleteGameManagerController({ deleteGameManagerLogic }) {
    return async function deleteGameManagerController(req, res, next) {
        const gameManagerId = req.params.id;
        const deletedGameManager = await deleteGameManagerLogic(gameManagerId);
        if (!deletedGameManager.ok) {
            return next({
                status: deletedGameManager.status,
                message: deletedGameManager.error || deletedGameManager.message || "Unknown error"
            });
        }
        return res.status(204).send(); 
    };
}
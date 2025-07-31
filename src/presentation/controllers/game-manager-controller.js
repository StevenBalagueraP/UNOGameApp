export function makeCreateGameManagerController({ createGameManagerLogic }) {
    return async function createGameManagerController(req, res, next) {
        try {
            const gameManagerData = req.body;
            const newGameManager = await createGameManagerLogic(gameManagerData);
            res.status(201).json(newGameManager);
        } catch (error) {
            next(error); 
        }
    }
}

export function makeGetGameManagerByIdController({ getGameManagerByIdLogic }) {
    return async function getGameManagerByIdController(req, res, next) {
        try {
            const gameManagerId = req.params.id;
            const gameManager = await getGameManagerByIdLogic(gameManagerId);
            res.status(200).json(gameManager);
        } catch (error) {
            next(error); 
        }
    };
}

export function makeUpdateGameManagerController({ updateGameManagerLogic }) {
    return async function updateGameManagerController(req, res, next) {
        try {
            const gameManagerId = req.params.id;
            const updatedGameManager = await updateGameManagerLogic(gameManagerId, req.body);
            res.status(200).json(updatedGameManager);
        } catch (error) {
            next(error); 
        }
    };
}

export function makeDeleteGameManagerController({ deleteGameManagerLogic }) {
    return async function deleteGameManagerController(req, res, next) {
        try {
            const gameManagerId = req.params.id;
            await deleteGameManagerLogic(gameManagerId);
            res.status(204).send(); 
        } catch (error) {
            next(error); 
        }
    };
}
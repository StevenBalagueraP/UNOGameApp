export function makeCreatePlayerController({createPlayerLogic}) {
    return async function createPlayerController(req, res, next) {
        try {
            const result = await createPlayerLogic(req.body);
            res.status(201).json(result);
        } catch (error) {
            next(error); 
        }
    }
}

export function makeGetPlayerByIdController({getPlayerByIdLogic}){
    return async function getPlayerByIdController(req, res, next) {
        try {
            const playerId = req.params.id;
            const player = await getPlayerByIdLogic(playerId);
            res.status(200).json(player);
        } catch (error) {
            next(error); 
        }
    }
}

export function makeUpdatePlayerController({updatePlayerLogic}) {
    return async function updatePlayerController(req, res, next) {
        try {
            const playerId = req.params.id;
            const updatedPlayer = await updatePlayerLogic(playerId, req.body);
            res.status(200).json(updatedPlayer);
        } catch (error) {
            next(error); 
        }
    }
}

export function makeDeletePlayerController({deletePlayerLogic}) {
    return async function deletePlayerController(req, res, next) {
        try {
            const playerId = req.params.id;
            await deletePlayerLogic(playerId);
            res.status(204).send(); 
        } catch (error) {
            next(error); 
        }
    }
}
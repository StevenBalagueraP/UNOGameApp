export function makeCreatePlayerController({createPlayerLogic}) {
    return async function createPlayerController(req, res, next) {
        const result = await createPlayerLogic(req.body);
        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message || "Unknown error",
                value: error.value || {}
            });
        }
        return res.status(201).json(result.value);
    }
}

export function makeGetPlayerByIdController({getPlayerByIdLogic}){
    return async function getPlayerByIdController(req, res, next) {
        const playerId = req.params.id;
        const player = await getPlayerByIdLogic(playerId);
        if (player.isLeft) {
            const error = player.value;
            return next({
                status: error.status,
                message: error.message || "Unknown error",
                value: error.value || {}
            });
        }
        return res.status(200).json(player.value);
    }
}

export function makeUpdatePlayerController({updatePlayerLogic}) {
    return async function updatePlayerController(req, res, next) {
        const playerId = req.params.id;
        const updatedPlayer = await updatePlayerLogic(playerId, req.body);
        if (updatedPlayer.isLeft) {
            const error = updatedPlayer.value;
            return next({
                status: error.status,
                message: error.message || "Unknown error",
                value: error.value || {}
            });
        }
        return res.status(200).json(updatedPlayer.value);
    }
}

export function makeDeletePlayerController({deletePlayerLogic}) {
    return async function deletePlayerController(req, res, next) {
        const playerId = req.params.id;
        const deletedPlayer = await deletePlayerLogic(playerId);
        if (deletedPlayer.isLeft) {
            const error = deletedPlayer.value;
            return next({
                status: error.status,
                message: error.message || "Unknown error",
                value: error.value || {}
            });
        }
        res.status(204).send(); 
    }
}
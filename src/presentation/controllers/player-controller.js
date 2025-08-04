export function makeCreatePlayerController({createPlayerLogic}) {
    return async function createPlayerController(req, res, next) {
        const result = await createPlayerLogic(req.body);
        if (!result.ok) { 
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(201).json(result.value);
    }
}

export function makeGetPlayerByIdController({getPlayerByIdLogic}){
    return async function getPlayerByIdController(req, res, next) {
        const playerId = req.params.id;
        const player = await getPlayerByIdLogic(playerId);
        if (!player.ok) {
            return next({
                status: player.status,
                message: player.error || player.message || "Unknown error"
            });
        }
        return res.status(200).json(player.value);
    }
}

export function makeUpdatePlayerController({updatePlayerLogic}) {
    return async function updatePlayerController(req, res, next) {
        const playerId = req.params.id;
        const updatedPlayer = await updatePlayerLogic(playerId, req.body);
        if (!updatedPlayer.ok) {
            return next({
                status: updatedPlayer.status,
                message: updatedPlayer.error || updatedPlayer.message || "Unknown error"
            });
        }
        return res.status(200).json(updatedPlayer.value);
    }
}

export function makeDeletePlayerController({deletePlayerLogic}) {
    return async function deletePlayerController(req, res, next) {
        const playerId = req.params.id;
        const deletedPlayer = await deletePlayerLogic(playerId);
        if (!deletedPlayer.ok) {
            return next({
                status: deletedPlayer.status,
                message: deletedPlayer.error || deletedPlayer.message || "Unknown error"
            });
        }
        res.status(204).send(); 
    }
}
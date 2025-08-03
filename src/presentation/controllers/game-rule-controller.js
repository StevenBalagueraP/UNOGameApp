export function makeCreateGameRuleController({ createGameRuleLogic }) {
    return async function createGameRuleController(req, res) {
        const data = req.body;
        const idUser = req.user.idUser;
        const allData = {
            ...data,
            idUser
        };
        console.log("Received data:", allData);
        const result = await createGameRuleLogic(allData);
        if (!result.ok) {
            return next({
                status: newGameManager.status,
                message: newGameManager.error || newGameManager.message || "Unknown error"
            })
        }
        return res.status(201).json({ message: result.message, game_id: result.value });
    };
}

export function makeGetGameStatusController({ getGameStatusLogic }) {
    return async function getGameStatusController(req, res, next) {
        const idGameRule = req.params.id;
        const result = await getGameStatusLogic(idGameRule);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json(result.value);
    };
}

export function makeGetCurrentPlayerController({ getCurrentPlayerLogic }) {
    return async function getCurrentPlayerController(req, res, next) {
        const idGameRule = req.params.id;
        const result = await getCurrentPlayerLogic(idGameRule);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json(result.value);
    };
}
export function makeCreateGameRuleController({ createGameRuleLogic }) {
    return async function createGameRuleController(req, res, next) {
        const data = req.body;
        const idUser = req.user.idUser;
        const allData = {
            ...data,
            idUser
        };
        console.log("Received data:", allData);
        const result = await createGameRuleLogic(allData);
        if (result.isLeft){
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(201).json(result.value);
    };
}

export function makeGetGameStatusController({ getGameStatusLogic }) {
    return async function getGameStatusController(req, res, next) {
        const idGameRule = req.params.id;
        const result = await getGameStatusLogic(idGameRule);
        if (result.isLeft){
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(200).json(result.value);
    };
}

export function makeGetCurrentPlayerController({ getCurrentPlayerLogic }) {
    return async function getCurrentPlayerController(req, res, next) {
        const idGameRule = req.params.id;
        const result = await getCurrentPlayerLogic(idGameRule);
        if (result.isLeft){
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(200).json(result.value);
    };
}

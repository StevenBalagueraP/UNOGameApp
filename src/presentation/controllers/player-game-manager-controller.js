export function makeJoinPlayerToTheGameController({ joinPlayerToTheGameLogic }){
    return async function joinPlayerToTheGameController(req, res, next) {
        const { idGameRule } = req.body;
        const idUser = req.user.idUser;
        const data = {
            idGameRule,
            idUser
        };
        const result = await joinPlayerToTheGameLogic(data);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json({ message: result.message });      
    }
}

export function makeStartGameController({ startGameLogic }) {
    return async function startGameController(req, res, next) {
        const { idGameRule } = req.body;
        const idUser = req.user.idUser;
        const data = {
            idGameRule,
            idUser
        };
        const result = await startGameLogic(data);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json({ message: result.message });
    }
}

export function makeLeaveGameController({ leaveGameLogic }) {
    return async function leaveGameController(req, res, next) {
        const { idGameRule } = req.body;
        const idUser = req.user.idUser;
        const data = {
            idGameRule,
            idUser
        };
        const result = await leaveGameLogic(data);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json({ message: result.message });
    }
}

export function makeFinishGameController({ finishGameLogic }) {
    return async function finishGameController(req, res, next) {
        const { idGameRule } = req.body;
        const idUser = req.user.idUser;
        const data = {
            idGameRule,
            idUser
        };
        const result = await finishGameLogic(data);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json({ message: result.message });
    }
}

export function makeGetPlayersGameController({ getPlayersGameLogic }) {
    return async function getPlayersGameController(req, res, next) {
        const { idGameRule } = req.params;;
        const result = await getPlayersGameLogic(idGameRule);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json(result.data);
    }
}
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
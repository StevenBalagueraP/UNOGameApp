export function makeCreateGameRuleController({ createGameRuleLogic }) {
    return async function createGameRuleController(req, res) {
        const data = req.body;
        const result = await createGameRuleLogic(data);
        if (!result.ok) {
            return next({
                status: newGameManager.status,
                message: newGameManager.error || newGameManager.message || "Unknown error"
            })
        }
        return res.status(201).json({ message: result.message, game_id: result.value });
    };
}
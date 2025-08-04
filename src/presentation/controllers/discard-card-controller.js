export function makeGetTopDiscardedCardController({ getTopDiscardedCardLogic }){
    return async function getTopDiscardedCardController(req, res, next) {
        const gameId = req.params.id;
        const result = await getTopDiscardedCardLogic(gameId);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(200).json(result.value);
    }
}
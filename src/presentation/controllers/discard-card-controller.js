export function makeGetTopDiscardedCardController({ getTopDiscardedCardLogic }){
    return async function getTopDiscardedCardController(req, res, next) {
        const gameId = req.params.id;
        const result = await getTopDiscardedCardLogic(gameId);
        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status || 500,
                message: error.error || error.message || "Unknown error"
            });
        }
        return res.status(200).json(result.value);
    }
}
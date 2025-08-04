export function makeGetTopDiscardedCardLogic(getTopDiscardedCardDB){
    return async function getTopDiscardedCardLogic(idGameRule) {
        if (!idGameRule) {
            return { ok: false, status: 400, message: "No data provided" }
        }
        const topDiscardedCard = await getTopDiscardedCardDB(idGameRule);
        if (!topDiscardedCard) {
            return { ok: false, status: 404, message: "No discarded cards found for this game rule" }
        }
        return { ok: true, value: topDiscardedCard };
    }
}
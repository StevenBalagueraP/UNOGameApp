export function makeCreateGameRuleLogic(createGameRuleDB){
    return async function joinPlayerToTheGameLogic(data) {
        if (!data.idGameManager || !data.rules || !data.idUser) {
            return { ok: false, status: 400, message: "Missing required game rule data" };
        }
        const gameRule = await createGameRuleDB(data);
        if (!gameRule) {
            return { ok: false, status: 500, message: "Failed to create game rule" };
        }
        const idGameRule = gameRule.idGameRule;
        return { ok: true, message: "Game Created Succesfully", value: idGameRule };
    }
}
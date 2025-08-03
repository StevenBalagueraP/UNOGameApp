export function makeJoinPlayerToTheGameLogic(createPlayerGameManagerDB, getGameRuleByIdDB, getPlayerGameManagerByIdsDB){
    return async function JoinPlayerToTheGameLogic(data) {
        console.log("JoinPlayerToTheGameLogic called with data:", data);
        if (!data.idUser || !data.idGameRule) {
            return { ok: false, status: 400, message: "Invalid data provided" };
        }
        const existingGameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!existingGameRule) {
            return { ok: false, status: 404, message: `Game Rule with id ${data.idGameRule} not found` };
        }
        const existingPlayerGameManager = await getPlayerGameManagerByIdsDB(data.idUser, data.idGameRule);
        if (existingPlayerGameManager) {
            return { ok: false, status: 409, message: "Player is already joined to the game" };
        }
        const playerGameManager = await createPlayerGameManagerDB(data);
        if (!playerGameManager) {
            return { ok: false, status: 500, message: "Failed to create player game manager" };
        }
        return { ok: true, message: "user join to the game succesfully" };
    }
}
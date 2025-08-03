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

export function makeGetGameStatusLogic(getGameRuleByIdDB){
    return async function getGameStatusLogic(idGameRule){
        console.log("getGameStatusLogic called with idGameRule:", idGameRule || "undefined");
        if (!idGameRule){
            return { ok: false, status: 400, message: "Missing required game rule data" };
        }

        const gameRule = await getGameRuleByIdDB(idGameRule)
        if (!gameRule){
            return { ok: false, status: 404, message: "gameRule not found" };
        }
        const statusResponse = {
            idGame: gameRule.idGameRule,
            status: gameRule.status
        }
        return { ok: true,  value: statusResponse }
    }
}

export function makeGetCurrentPlayerLogic(getGameRuleByIdDB){
    return async function getCurrentPlayerLogic(idGameRule) {
        if (!idGameRule) {
            return { ok: false, status: 400, message: "Missing required game rule data" };
        }
        const gameRule = await getGameRuleByIdDB(idGameRule);
        if (!gameRule) {
            return { ok: false, status: 404, message: "Game Rule not found" };
        }
        const currentPlayer = "player: " + gameRule.currentPlayer;
        return { ok: true, value: { currentPlayer } };
    }
}
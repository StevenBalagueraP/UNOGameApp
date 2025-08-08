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

export function makeStartGameLogic(getGameManagerByIdDB, getGameRuleByIdDB, patchStatusGameRuleDB){
    return async function startGameLogic(data) {
        console.log("data: ", data);

        if (!data.idGameRule) {
            return { ok: false, status: 400, message: "Invalid data provided" };
        }
        const gameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!gameRule) {
            return { ok: false, status: 404, message: `Game Rule with id ${data.idGameRule} not found` };
        }
        

        const isCreator = data.idUser === gameRule.idUser;
        const isWaiting = gameRule.status === "WAITING";


        if ( !isCreator || !isWaiting) {
            return { ok: false, status: 403, message: "Game cannot be started" };
        }
        const gameManager = await getGameManagerByIdDB(gameRule.idGameManager);
        const updateStatus = await patchStatusGameRuleDB(data.idGameRule, "IN PROGRESS");

        if (!updateStatus) {
            return { ok: false, status: 500, message: "Failed to update game rule status" };
        }

        return { ok: true, message: "Game started successfully" };  
    }
}

export function makeLeaveGameLogic(getPlayerGameManagerByIdsDB, getGameRuleByIdDB, deletePlayerGameManagerByIdDB){
    return async function leaveGameLogic(data) {
        console.log("leaveGameLogic called with data:", data);
        if (!data.idUser || !data.idGameRule) {
            return { ok: false, status: 400, message: "Invalid data provided" };
        }
        const player = await getPlayerGameManagerByIdsDB(data.idUser, data.idGameRule);
        if (!player) {
            return { ok: false, status: 404, message: "Player not found in the game" };
        }
        const gameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!gameRule) {
            return { ok: false, status: 404, message: `Game Rule with id ${data.idGameRule} not found` };
        }
        const isUserRegistered = player.idUser === data.idUser;
        const isInProgress = gameRule.status === "IN PROGRESS";

        if (!isUserRegistered || !isInProgress) {
            return { ok: false, status: 403, message: "Player cannot leave the game" };
        }
        const deletePlayer = await deletePlayerGameManagerByIdDB(data.idUser);
        if (!deletePlayer) {
            return { ok: false, status: 500, message: "Failed to remove player from the game" };
        }
        return { ok: true, message: "Player left the game successfully" };   
    }
}

export function makeFinishGameLogic(getGameRuleByIdDB, patchStatusGameRuleDB){
    return async function finishGameLogic(data) {
        if (!data.idGameRule || !data.idUser) {
            return { ok: false, status: 400, message: "Invalid data provided" };
        }
        const gameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!gameRule) {
            return { ok: false, status: 404, message: `Game Rule with id ${data.idGameRule} not found` };
        }
        const isCreator = data.idUser === gameRule.idUser;
        const isInProgress = gameRule.status === "IN PROGRESS";
        console.log("isCreator: ", isCreator);
        console.log("isInProgress: ", isInProgress);
        if (!isCreator || !isInProgress) {
            return { ok: false, status: 403, message: "Game cannot be finished " };
        }
        const updateStatus = await patchStatusGameRuleDB(data.idGameRule, "FINISHED");
        if (!updateStatus) {
            return { ok: false, status: 500, message: "Failed to update game rule status" };
        }
        return { ok: true, message: "Game finished successfully" };
    }
}

export function makeGetPlayersGameLogic(getPlayersByIdPlayerGameManager, getUsersByIdsDB){
    return async function getPlayersGameLogic(idGameRule) {
        if (!idGameRule) {
            return { ok: false, status: 400, message: "Invalid idGameRule provided" };
        }
        const players = await getPlayersByIdPlayerGameManager(idGameRule);

        if (!players || players.length === 0) {
            return { ok: false, status: 404, message: "No players found for this game rule" };
        }
        const playerIds = players.map(player => player.idUser);
        const users = await getUsersByIdsDB(playerIds);
        const usernames = users.map(user => user.userName);
        return {
            ok: true,
            data: {
                gameId: idGameRule,
                players: usernames
            }
        };

    }
}

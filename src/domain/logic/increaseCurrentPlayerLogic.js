export async function increaseCurrentPlayerIndexLogic(incrementCurrentPlayerIndex, getPlayersByIdPlayerGameManager, getGameRuleByIdDB, patchCurrentPlayerGameRule, idGameRule) {
        const players = await getPlayersByIdPlayerGameManager(idGameRule);
        const totalPlayers = players.length;

        await incrementCurrentPlayerIndex(idGameRule);

        const updatedGameRule = await getGameRuleByIdDB(idGameRule);

        if (updatedGameRule.currentPlayer > totalPlayers) {
            await patchCurrentPlayerGameRule(idGameRule); 
            return 1;
        }

        return updatedGameRule.currentPlayer;
    }

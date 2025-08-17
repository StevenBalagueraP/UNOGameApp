import { Either } from "../../domain/logic/monad-logic.js";
import { CredentialError } from "../error/credential-errors.js";
import { ServerError, NotFoundError, AlreadyExist } from "../error/general-errors.js";
import { GameCannotBeStartedError, PlayerCannotLeaveGameError, GameCannotBeFinishedError, ThereAreNoPlayersError } from "../error/player-game-manager-error.js";
import { validateData } from "./validateData.js";

export function makeJoinPlayerToTheGameLogic(createPlayerGameManagerDB, getGameRuleByIdDB, getPlayerGameManagerByIdsDB){
    return async function JoinPlayerToTheGameLogic(data) {
        console.log("JoinPlayerToTheGameLogic called with data:", data);
        const requiredFields = ["idUser", "idGameRule"];
        if (!validateData(data, requiredFields)) {
            return Either.Left(CredentialError(data));
        }
        const existingGameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!existingGameRule) {
            return Either.Left(NotFoundError("Game Rule", data.idGameRule));
        }
        const existingPlayerGameManager = await getPlayerGameManagerByIdsDB(data.idUser, data.idGameRule);
        if (existingPlayerGameManager) {
            return Either.Left(AlreadyExist("Player", data.user))
        }
        const playerGameManager = await createPlayerGameManagerDB(data);
        if (!playerGameManager) {
            return Either.Left(ServerError("Game Rule", data.idGameRule));
        }
        return Either.Right("Player joined the game successfully");
    }
}

export function makeStartGameLogic(getGameManagerByIdDB, getGameRuleByIdDB, patchStatusGameRuleDB){
    return async function startGameLogic(data) {
        console.log("data: ", data);

        if (!data.idGameRule) {
            return Either.Left(CredentialError(data));
        }
        const gameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!gameRule) {
            return Either.Left(NotFoundError("Game Rule", data.idGameRule));
        }
        const isCreator = data.idUser === gameRule.idUser;
        const isWaiting = gameRule.status === "WAITING";

        if ( !isCreator || !isWaiting ) {
            return Either.Left(GameCannotBeStartedError(data.idGameRule));
        }
        const gameManager = await getGameManagerByIdDB(gameRule.idGameManager);
        const updateStatus = await patchStatusGameRuleDB(data.idGameRule, "IN PROGRESS");

        if (!updateStatus) {
            return Either.Left(ServerError("Game Rule", data.idGameRule));
        }

        return Either.Right("Game started successfully");  
    }
}

export function makeLeaveGameLogic(getPlayerGameManagerByIdsDB, getGameRuleByIdDB, deletePlayerGameManagerByIdDB){
    return async function leaveGameLogic(data) {
        console.log("leaveGameLogic called with data:", data);
        if (!data.idUser || !data.idGameRule) {
            return Either.Left(CredentialError(data));
        }
        const player = await getPlayerGameManagerByIdsDB(data.idUser, data.idGameRule);
        if (!player) {
            return Either.Left(NotFoundError("player", data.idUser));
        }
        const gameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!gameRule) {
            return Either.Left(NotFoundError("Game Rule", data.idGameRule));
        }
        const isUserRegistered = player.idUser === data.idUser;
        const isInProgress = gameRule.status === "IN PROGRESS";

        if (!isUserRegistered || !isInProgress) {
            return Either.Left(PlayerCannotLeaveGameError(data.idUser) );
        }
        const deletePlayer = await deletePlayerGameManagerByIdDB(data.idUser);
        if (!deletePlayer) {
            return Either.Left(ServerError("Player", data.idUser));
        }
        return Either.Right("Player left the game successfully");   
    }
}

export function makeFinishGameLogic(getGameRuleByIdDB, patchStatusGameRuleDB){
    return async function finishGameLogic(data) {
        const requiredFields = ["idGameRule", "idUser"];
        if (!validateData(data, requiredFields)) {
            return Either.Left(CredentialError(data));
        }
        const gameRule = await getGameRuleByIdDB(data.idGameRule);
        if (!gameRule) {
            return Either.Left(NotFoundError("Game Rule", data.idGameRule));
        }
        const isCreator = data.idUser === gameRule.idUser;
        const isInProgress = gameRule.status === "IN PROGRESS";
        if (!isCreator || !isInProgress) {
            return Either.Left(GameCannotBeFinishedError(data.idGameRule));
        }
        const updateStatus = await patchStatusGameRuleDB(data.idGameRule, "FINISHED");
        if (!updateStatus) {
            return Either.Left(ServerError("Game Rule", data.idGameRule));
        }
        return Either.Right("Game finished successfully");
    }
}

export function makeGetPlayersGameLogic(getPlayersByIdPlayerGameManager, getUsersByIdsDB){
    return async function getPlayersGameLogic(idGameRule) {
        if (!idGameRule) {
            return Either.Left(CredentialError({ idGameRule }) );
        }
        const players = await getPlayersByIdPlayerGameManager(idGameRule);

        if (!players || players.length === 0) {
            return Either.Left(ThereAreNoPlayersError(idGameRule));
        }
        const playerIds = players.map(player => player.idUser);
        const users = await getUsersByIdsDB(playerIds);
        const usernames = users.map(user => user.userName);
        return Either.Right({
            gameId: idGameRule,
            players: usernames
        })
    }
}

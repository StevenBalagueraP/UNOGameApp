import { playerGameManagerModel } from "../models/player-game-manager.js";

export async function createPlayerGameManagerDB(data) {
    return await playerGameManagerModel.create(data);
}

export async function getPlayerGameManagerByIdsDB(idUser, idGameRule) {
    return await playerGameManagerModel.findOne({
        where: {
            idUser: idUser,
            idGameRule: idGameRule
        }
    });
}
export async function getPlayersByIdPlayerGameManager(idGameRule) {
    return await playerGameManagerModel.findAll({
        where: {
            idGameRule: idGameRule
        }
    });
}

export async function deletePlayerGameManagerByIdDB(idUser) {
    return await playerGameManagerModel.destroy({
        where: {
            idUser: idUser
        }
    });
}

export async function getCardsByIdUserPlayerGameManager(idUser, idGameRule) {
    return await playerGameManagerModel.findAll({
        where: {
            idUser: idUser,
            idGameRule: idGameRule
        }
    });
}

export async function getCardByIdUserPlayerGameManager(idUser, idGameRule) {
    return await playerGameManagerModel.findOne({
        where: {
            idUser: idUser,
            idGameRule: idGameRule
        }
    });
}

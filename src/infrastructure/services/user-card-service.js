import userCardModel from "../models/user-card-model.js";

export async function createUserCardDB(data) {
    return await userCardModel.create(data);
}

export async function getUserCardByIdDB(id) {
    return await userCardModel.findByPk(id);
}

export async function getUserCardByIdPlayerGameManagerDB(idPlayerGameManager) {
    return await userCardModel.findAll({
        where: {
            idPlayerGameManager: idPlayerGameManager
        }
    });
}

export async function getUserCardsByidsDB(ids) {
    return await userCardModel.findAll({
        where: { idUserCard: ids },
        raw: true
    });
}

export async function deleteUserCardByIdDB(data){
    return await userCardModel.destroy({
        where: data
    });
}

export async function getUserCardsByUserAndRuleDB(idUser, idGameRule) {
    return await userCardModel.findAll({
        where: {
            idUser: idUser,
            idGameRule: idGameRule
        }
    });
}

export async function getUserCardsByIdGameRule(idGameRule) {
    return await userCardModel.findAll({
        where: {
            idGameRule: idGameRule
        }
    });
}

export async function addCardToPlayerHand(data) {
    return await userCardModel.create(data);
}
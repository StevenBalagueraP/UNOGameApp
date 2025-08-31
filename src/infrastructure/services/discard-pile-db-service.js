import discardPileModel from "../models/discard-pile-model.js";
import cardModel from "../models/card-model.js";

export async function createDiscardPileDB(data) {
    return await discardPileModel.create(data);
}

export async function getTopDiscardedCardDB(idGameRule) { 
    return await discardPileModel.findOne({
        where: { idGameRule },
        order: [['createdAt', 'DESC']],
    });
}

export async function getAllDiscardedCardsDB(idGameRule) {
    return await discardPileModel.findAll({
        where: { idGameRule },
        order: [['createdAt', 'DESC']],
    });
}
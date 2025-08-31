import cardModel from "../models/card-model.js";

export async function createCardDB(data) {
    return await cardModel.create(data);
}

export async function getCardByIdDB(id) {
    return await cardModel.findByPk(id);
}

export async function getCardsByIdDB(ids) {
    return await cardModel.findAll({
        where: { idCard: ids },
        raw: true
    });
}

export async function updateCardById(id, data) {
    await cardModel.update(data, { where: { idCard: id } });
    return await getCardByIdDB(id);
}

export async function deleteCardById(id) {
    await cardModel.destroy({ where: { idCard: id } });
}

export async function getAllCardsDB(){
    return await cardModel.findAll({ raw: true });
}

export async function getCardByColorAndValueDB(color, value){
    return await cardModel.findOne({
        where: { color: color, value: value },
        raw: true
    });
}
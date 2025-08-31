import turnHistoryModel from "../models/turn-history-model.js";

export async function addTurnHistoryDB(data) {
    return await turnHistoryModel.create(data);
}
export async function getTurnHistoryByActionDB(idUser, idGameRule, action) {
    return await turnHistoryModel.findOne({
      where: { idUser, idGameRule, action }
    });
  }
  
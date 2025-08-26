import turnHistoryModel from "../models/turn-history-model.js";

export async function addTurnHistoryDB(data) {
    return await turnHistoryModel.create(data);
}
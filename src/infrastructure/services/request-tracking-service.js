import requestTrackingModel from "../../infrastructure/models/tracking-log-model.js";

export async function getAllRequestLogsDB() {
    return await requestTrackingModel.findAll({ raw: true });
}

export async function createRequestLogDB(data) {
    return await requestTrackingModel.create(data);
}

export async function getRequestsByEndpointDB(endpoint) {
    return await requestTrackingModel.findAll({
        where: { endpointAccess: endpoint },
        raw: true
    });
}

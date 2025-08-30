import { Router } from "express";
import { makeGetRequestsStatsLogic,
    makeGetResponseTimesLogic,
    makeGetStatusCodesStatsLogic,
    makeGetPopularEndpointsLogic  } from "../../domain/logic/request-tracking-logic.js";


import { makeGetRequestsStatsController,
    makeGetResponseTimesController,
    makeGetStatusCodesStatsController,
    makeGetPopularEndpointsController } from "../controllers/request-tracking-controller.js";


import { getAllRequestLogsDB } from "../../infrastructure/services/request-tracking-service.js";

  export const getRequestsStatsLogic = makeGetRequestsStatsLogic({ getAllRequestLogsDB });
  export const getResponseTimesLogic = makeGetResponseTimesLogic({ getAllRequestLogsDB });
  export const getStatusCodesStatsLogic = makeGetStatusCodesStatsLogic({ getAllRequestLogsDB });
  export const getPopularEndpointsLogic = makeGetPopularEndpointsLogic({ getAllRequestLogsDB });

  export const getRequestsStatsController = makeGetRequestsStatsController({ getRequestsStatsLogic });
  export const getResponseTimesController = makeGetResponseTimesController({ getResponseTimesLogic });
  export const getStatusCodesStatsController = makeGetStatusCodesStatsController({ getStatusCodesStatsLogic });
  export const getPopularEndpointsController = makeGetPopularEndpointsController({ getPopularEndpointsLogic });


const trackingRoute = Router();

trackingRoute.get("/requests", getRequestsStatsController);
trackingRoute.get("/response-times", getResponseTimesController);
trackingRoute.get("/status-codes", getStatusCodesStatsController);
trackingRoute.get("/popular-endpoints", getPopularEndpointsController);

export default trackingRoute;

import { Router } from "express";
import { makeGetRequestsStatsLogic,
    makeGetResponseTimesLogic,
    makeGetStatusCodesStatsLogic,
    makeGetPopularEndpointsLogic  } from "../../domain/logic/stats-logic.js";
// controllers/requestTrackingControllers.js

import { makeGetRequestsStatsController,
    makeGetResponseTimesController,
    makeGetStatusCodesStatsController,
    makeGetPopularEndpointsController } from "../controllers/stats-controller.js";


import { getAllRequestLogsDB } from "../../infrastructure/services/request-tracking-service.js";
  
  // Inyección del servicio en la lógica
  export const getRequestsStatsLogic = makeGetRequestsStatsLogic({ getAllRequestLogsDB });
  export const getResponseTimesLogic = makeGetResponseTimesLogic({ getAllRequestLogsDB });
  export const getStatusCodesStatsLogic = makeGetStatusCodesStatsLogic({ getAllRequestLogsDB });
  export const getPopularEndpointsLogic = makeGetPopularEndpointsLogic({ getAllRequestLogsDB });
  
  // Inyección de lógica en los controladores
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

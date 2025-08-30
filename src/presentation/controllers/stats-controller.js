// controllers/requestTrackingControllers.js

// 1. Total requests con breakdown
export function makeGetRequestsStatsController({ getRequestsStatsLogic }) {
    return async function getRequestsStatsController(req, res, next) {
      const result = await getRequestsStatsLogic();
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      return res.status(200).json(result.value);
    };
  }
  
  // 2. Response times avg, min, max
  export function makeGetResponseTimesController({ getResponseTimesLogic }) {
    return async function getResponseTimesController(req, res, next) {
      const result = await getResponseTimesLogic();
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      return res.status(200).json(result.value);
    };
  }
  
  // 3. Status codes count
  export function makeGetStatusCodesStatsController({ getStatusCodesStatsLogic }) {
    return async function getStatusCodesStatsController(req, res, next) {
      const result = await getStatusCodesStatsLogic();
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      return res.status(200).json(result.value);
    };
  }
  
  // 4. Most popular endpoints
  export function makeGetPopularEndpointsController({ getPopularEndpointsLogic }) {
    return async function getPopularEndpointsController(req, res, next) {
      const result = await getPopularEndpointsLogic();
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      return res.status(200).json(result.value);
    };
  }
  
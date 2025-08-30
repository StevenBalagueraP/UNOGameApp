import { Either } from "../../domain/utils/monad-logic.js";
import { ServerError, NotFoundError } from "../error/general-errors.js";

// 1. Total requests con breakdown
export function makeGetRequestsStatsLogic({ getAllRequestLogsDB }) {
  return async function getRequestsStatsLogic() {
    try {
      const logs = await getAllRequestLogsDB();
      if (!logs || logs.length === 0) {
        return Either.Left(NotFoundError("RequestLogs", {}));
      }

      const breakdown = {};
      logs.forEach(log => {
        const endpoint = log.endpointAccess;
        const method = log.requestMethod;
        if (!breakdown[endpoint]) breakdown[endpoint] = {};
        if (!breakdown[endpoint][method]) breakdown[endpoint][method] = 0;
        breakdown[endpoint][method] += 1;
      });

      return Either.Right({
        total_requests: logs.length,
        breakdown
      });
    } catch (err) {
      return Either.Left(ServerError("RequestLogs", err.message));
    }
  };
}

// 2. Response times avg, min, max
export function makeGetResponseTimesLogic({ getAllRequestLogsDB }) {
  return async function getResponseTimesLogic() {
    try {
      const logs = await getAllRequestLogsDB();
      if (!logs || logs.length === 0) {
        return Either.Left(NotFoundError("RequestLogs", {}));
      }

      const response = {};
      logs.forEach(log => {
        const endpoint = log.endpointAccess;
        if (!response[endpoint]) {
          response[endpoint] = { times: [] };
        }
        response[endpoint].times.push(log.responseTimeMs);
      });

      const formatted = {};
      for (const [endpoint, { times }] of Object.entries(response)) {
        const avg = times.reduce((a, b) => a + b, 0) / times.length;
        formatted[endpoint] = {
          avg: Math.round(avg),
          min: Math.min(...times),
          max: Math.max(...times)
        };
      }

      return Either.Right(formatted);
    } catch (err) {
      return Either.Left(ServerError("ResponseTimes", err.message));
    }
  };
}

// 3. Status codes count
export function makeGetStatusCodesStatsLogic({ getAllRequestLogsDB }) {
  return async function getStatusCodesStatsLogic() {
    try {
      const logs = await getAllRequestLogsDB();
      if (!logs || logs.length === 0) {
        return Either.Left(NotFoundError("RequestLogs", {}));
      }

      const codes = {};
      logs.forEach(log => {
        const code = log.statusCode;
        if (!codes[code]) codes[code] = 0;
        codes[code] += 1;
      });

      return Either.Right(codes);
    } catch (err) {
      return Either.Left(ServerError("StatusCodes", err.message));
    }
  };
}

// 4. Most popular endpoints
export function makeGetPopularEndpointsLogic({ getAllRequestLogsDB }) {
  return async function getPopularEndpointsLogic() {
    try {
      const logs = await getAllRequestLogsDB();
      if (!logs || logs.length === 0) {
        return Either.Left(NotFoundError("RequestLogs", {}));
      }

      const counts = {};
      logs.forEach(log => {
        const endpoint = log.endpointAccess;
        if (!counts[endpoint]) counts[endpoint] = 0;
        counts[endpoint] += 1;
      });

      const most_popular = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

      if (!most_popular) {
        return Either.Left(NotFoundError("PopularEndpoint", {}));
      }

      return Either.Right({
        most_popular: most_popular[0],
        request_count: most_popular[1]
      });
    } catch (err) {
      return Either.Left(ServerError("PopularEndpoints", err.message));
    }
  };
}

export function makeCreateUserCardController({ createUserCardLogic }) {
    return async function createUserCardController(req, res, next) {
        const data = req.body;

        const result = await createUserCardLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const userCard = result.value;
        return res.status(201).json(userCard);
    };
}
export function makePlayACardController({ playACardLogic }) {
    return async function playACardController(req, res, next) {
        const data = req.body;

        const result = await playACardLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const userCard = result.value;
        return res.status(200).json(userCard);
    };
}

export function makeDrawACardFromDeckController({ drawACardFromDeckLogic }){
    return async function drawACardFromDeckController(req, res, next) {
        const data = req.body;

        const result = await drawACardFromDeckLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        const userCard = result.value;
        return res.status(200).json(userCard);
    }
}

export function makeSayUNOController({ sayUNOLogic }){
  return async function sayUNOController(req, res, next) {
      const data = req.body;
      const result = await sayUNOLogic(data);
      if ( result.isLeft){
        const error = result.value;
        return next({
            status: error.status,
            message: error.message,
            value: error.value
        });
      }
      return res.status(200).json(result.value);
  }
}

export function makeChallengeAnotherPlayerController({ challengeAnotherPlayerLogic }) {
    return async function challengeAnotherPlayerController(req, res, next) {
      const data = req.body;
  
      const result = await challengeAnotherPlayerLogic(data);
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      const response = result.value;
      return res.status(200).json(response);
    };
  }

export function makePlayOrDrawACardController({ playOrDrawACardLogic }){
  return async function playOrDrawACardController(req, res, next) {
      const data = req.body;

      const result = await playOrDrawACardLogic(data);

      if (result.isLeft){
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
      return res.status(200).json(result.value);
  }
}

export function makeVerifyGameOverController({ verifyGameOverLogic }){
    return async function verifyGameOverController(req, res, next) {
      const data = req.body; 
  
      const result = await verifyGameOverLogic(data);
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      return res.status(200).json(result.value);
    }
}
  
  export function makeGetGameStatusController({ getGameStatusLogic }) {
    return async function getGameStatusController(req, res, next) {
      const data = req.body; 
  
      const result = await getGameStatusLogic(data);
  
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

export function makeViewOwnCardsController({ viewOwnCardsLogic }){
    return async function viewOwnCardsController(req, res, next) {
        const data = req.body;

        const result = await viewOwnCardsLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const userCards = result.value;
        return res.status(200).json(userCards);
    };
}

export function makeViewGameHistoryController({ viewGameHistoryLogic }) {
    return async function viewGameHistoryController(req, res, next) {
        const data = req.body;

        const result = await viewGameHistoryLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const history = result.value;
        return res.status(200).json(history);
    };
}

export function makeViewScoresController({ viewScoresLogic }) {
    return async function viewScoresController(req, res, next) {
        const data = req.body;

        const result = await viewScoresLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const scores = result.value;
        return res.status(200).json(scores);
    };
}

export function makeMultiplayerController({ multiplayerLogic }) {
    return async function multiplayerController(req, res, next) {
        const data = req.body;

        const result = await multiplayerLogic(data);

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

export function makeNextTurnController({ nextTurnLogic }) {
    return async function nextTurnController(req, res, next) {
        const { players, currentPlayerIndex } = req.body;
        const result = await nextTurnLogic({ players, currentPlayerIndex });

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

export function makePlaySkipCardController({ playSkipCardLogic }) {
    return async function playSkipCardController(req, res, next) {
        const { cardPlayed, currentPlayerIndex, players, direction, idGameRule } = req.body;
        const result = await playSkipCardLogic({ cardPlayed, currentPlayerIndex, players, direction, idGameRule });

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

export function makePlayReverseCardController({ playReverseCardLogic }) {
    return async function playReverseCardController(req, res, next) {
        const { cardPlayed, currentPlayerIndex, players, direction, idGameRule } = req.body;
        const result = await playReverseCardLogic({ cardPlayed, currentPlayerIndex, players, direction, idGameRule });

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

export function makeDrawCardController({ drawCardLogic }) {
    return async function drawCardController(req, res, next) {
        const { playerHand, deck, currentCard } = req.body;
        const result = await drawCardLogic({ playerHand, deck, currentCard });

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

export function makeCurrentStatusGameController({ currentStatusGameLogic }){
    return async function currentStatusGameController(req, res, next){
        const data = req.body;
        const result = await currentStatusGameLogic(data);
        if(result.isLeft){
          const error = result.value;
          return next({
            status: error.status,
            message: error.message,
            value: error.value
          });
        }
        res.status(200).json(result.value);
    }
}

export function makeGetOwnUserCardsController({ getOwnUserCardsLogic }){
    return async function getOwnUserCardsController(req, res, next) {
        const data = req.body;
        const result = await getOwnUserCardsLogic(data);
        if(result.isLeft){
          const error = result.value;
          return next({
            status: error.status,
            message: error.message,
            value: error.value
          });
        }
        res.status(200).json(result.value);
    }
}

export function makeGameHistoryController({ gameHistoryLogic }){
    return async function gameHistoryController(req, res, next) {
        const data = req.body;
        const result = await gameHistoryLogic(data);
        if (result.isLeft){
          const error = result.value;
            return next({
              status: error.status,
              message: error.message,
              value: error.value
            });
        }
        res.status(200).json(result.value);
    }
}

export function makeJoinPlayerToTheGameController({ joinPlayerToTheGameLogic }){
  return async function joinPlayerToTheGameController(req, res, next) {
    const data = req.body;
    const result = await joinPlayerToTheGameLogic(data);
    if (result.isLeft){
      const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
    }
    res.status(200).json(result.value);
  }
}
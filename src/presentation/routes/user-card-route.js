import { Router } from 'express';
// Servicios de base de datos
import { getUserByUserNameDB, getUserByIdDB } from "../../../src/infrastructure/services/user-db-service.js";
import { getAllCardsDB, getCardByIdDB, getCardsByIdDB, getCardByColorAndValueDB } from "../../../src/infrastructure/services/card-service.js";
import { createUserCardDB, deleteUserCardByIdDB, getUserCardsByUserAndRuleDB, getUserCardsByIdGameRule, addCardToPlayerHand } from "../../infrastructure/services/user-card-service.js";
import { createDiscardPileDB, getTopDiscardedCardDB, getAllDiscardedCardsDB } from "../../infrastructure/services/discard-pile-db-service.js";
import { addTurnHistoryDB, getTurnHistoryByActionDB, getTurnHistoryByIdGameRule } from "../../infrastructure/services/turn-history-db-service.js";

// Lógica de negocio
import { makePlayACardLogic, makeViewOwnCardsLogic, makeGetGameStatusLogic, makeViewGameHistoryLogic, makeViewScoresLogic, makeMultiplayerLogic } from "../../domain/logic/userCard/user-card-logic.js";
import { makeCreateUserCardLogic } from "../../../src/domain/logic/userCard/create-user-card-logic.js";
import { makeDrawACardFromDeckLogic } from "../../../src/domain/logic/userCard/draw-a-card-from-deck-logic.js";
import { makePlayOrDrawACardLogic } from '../../domain/logic/userCard/play-draw-card.js';
import { makeChallengeAnotherPlayerLogic } from '../../domain/logic/userCard/chagenge-another-player.js';
import { makeVerifyGameOverLogic } from '../../domain/logic/userCard/verify-game-over-logic.js';
import { makeNextTurnLogic } from '../../domain/logic/userCard/next-turn-logic.js';
import { makeSayUNOLogic } from "../../domain/logic/userCard/say-uno-logic.js";
import { makePlaySkipCardLogic } from '../../domain/logic/userCard/skip-card-logic.js';
import { makePlayReverseCardLogic } from '../../domain/logic/userCard/reverse-card-logic.js';
import { makeDrawCardLogic } from '../../domain/logic/userCard/draw-card-deck-logic.js';
import { makeCurrentStatusGameLogic } from '../../domain/logic/userCard/current-status-game-logic.js';

// Controladores
import { makePlayOrDrawACardController, makeCreateUserCardController, makePlayACardController, makeDrawACardFromDeckController, makeChallengeAnotherPlayerController, makeGetGameStatusController, makeViewOwnCardsController, makeViewGameHistoryController, makeViewScoresController, makeMultiplayerController, makeSayUNOController, makeVerifyGameOverController, makeNextTurnController } from "../controllers/user-card-controller.js";
import { makePlaySkipCardController, makePlayReverseCardController, makeDrawCardController, makeCurrentStatusGameController } from '../controllers/user-card-controller.js';
import { incrementCurrentPlayerIndex } from '../../infrastructure/services/game-rule-db-service.js';
import { getPlayersByIdPlayerGameManager } from '../../infrastructure/services/player-game-manager-service-db.js';
import { getGameRuleByIdDB, patchCurrentPlayerGameRule } from '../../infrastructure/services/game-rule-db-service.js';

const userCardRoutes = Router();
const playACardLogic = makePlayACardLogic({ getCardByIdDB, getTopDiscardedCardDB, getUserByUserNameDB, getUserCardsByUserAndRuleDB, getCardsByIdDB, addTurnHistoryDB, deleteUserCardByIdDB, createDiscardPileDB });
const drawACardFromDeckLogic = makeDrawACardFromDeckLogic({ getUserByUserNameDB, getAllCardsDB, getAllDiscardedCardsDB, getUserCardsByIdGameRule, addTurnHistoryDB, addCardToPlayerHand, getUserCardsByUserAndRuleDB,getTopDiscardedCardDB, getCardByIdDB });
const createUserCardLogic = makeCreateUserCardLogic({ getUserByUserNameDB, getAllCardsDB, createUserCardDB, createDiscardPileDB });
const sayUNOLogic = makeSayUNOLogic({ getUserCardsByIdGameRule, getUserByUserNameDB, addTurnHistoryDB, getTurnHistoryByActionDB, getUserByIdDB });
const challengeAnotherPlayerLogic = makeChallengeAnotherPlayerLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getTurnHistoryByActionDB, getAllCardsDB, getAllDiscardedCardsDB, getUserCardsByIdGameRule, addCardToPlayerHand, incrementCurrentPlayerIndex, getPlayersByIdPlayerGameManager, getGameRuleByIdDB, patchCurrentPlayerGameRule });
const playOrDrawACardLogic = makePlayOrDrawACardLogic({ getUserByUserNameDB, getCardByIdDB, getCardsByIdDB,  getUserCardsByUserAndRuleDB, getTopDiscardedCardDB, deleteUserCardByIdDB, addTurnHistoryDB, createDiscardPileDB, getAllCardsDB, getAllCardsDB, getUserCardsByIdGameRule, getAllDiscardedCardsDB, addCardToPlayerHand });
const verifyGameOverLogic = makeVerifyGameOverLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getUserCardsByIdGameRule });
const nextTurnLogic = makeNextTurnLogic();
const playSkipCardLogic = makePlaySkipCardLogic();
const playReverseCardLogic = makePlayReverseCardLogic();
const drawCardLogic = makeDrawCardLogic();
const currentStatusGameLogic = makeCurrentStatusGameLogic({ getTopDiscardedCardDB, getGameRuleByIdDB, getUserCardsByIdGameRule, getUserByIdDB, getCardByIdDB, getTurnHistoryByIdGameRule  });

const playACardController = makePlayACardController({ playACardLogic });
const drawACardFromDeckController = makeDrawACardFromDeckController({ drawACardFromDeckLogic });
const createUserCardController = makeCreateUserCardController({ createUserCardLogic });
const sayUnoController = makeSayUNOController({ sayUNOLogic });
const challengeAnotherPlayerController = makeChallengeAnotherPlayerController({ challengeAnotherPlayerLogic });
const playOrDrawACardController = makePlayOrDrawACardController({ playOrDrawACardLogic });
const verifyGameOverController = makeVerifyGameOverController({ verifyGameOverLogic });
const nextTurnController = makeNextTurnController({ nextTurnLogic });
const playSkipCardController = makePlaySkipCardController({ playSkipCardLogic });
const playReverseCardController = makePlayReverseCardController({ playReverseCardLogic });
const drawCardController = makeDrawCardController({ drawCardLogic });
const currentStatusGameController = makeCurrentStatusGameController({ currentStatusGameLogic });

const viewOwnCardsLogic = makeViewOwnCardsLogic();
const getGameStatusLogic = makeGetGameStatusLogic();
const viewGameHistoryLogic = makeViewGameHistoryLogic();
const viewScoresLogic = makeViewScoresLogic();
const multiplayerLogic = makeMultiplayerLogic();
const viewOwnCardsController = makeViewOwnCardsController({ viewOwnCardsLogic });
const getGameStatusController = makeGetGameStatusController({ getGameStatusLogic });
const viewGameHistoryController = makeViewGameHistoryController({ viewGameHistoryLogic });
const viewScoresController = makeViewScoresController({ viewScoresLogic });
const multiplayerController = makeMultiplayerController({ multiplayerLogic });


userCardRoutes.post('/user-card' ,createUserCardController);
userCardRoutes.post('/play-card', playACardController);
userCardRoutes.post('/draw-card', drawACardFromDeckController);
userCardRoutes.post('/say-uno', sayUnoController);
userCardRoutes.post('/challenge-uno', challengeAnotherPlayerController);
userCardRoutes.post('/end-turn', playOrDrawACardController);
userCardRoutes.post('/end-game', verifyGameOverController);
userCardRoutes.get('/view-own-cards', viewOwnCardsController);
userCardRoutes.get('/game-status', getGameStatusController);
userCardRoutes.get('/game-history', viewGameHistoryController);
userCardRoutes.get('/view-scores', viewScoresController);
userCardRoutes.get('/multiplayer', multiplayerController);
userCardRoutes.post('/play-card/next-turn', nextTurnController)
userCardRoutes.post('/play-card/skip-card', playSkipCardController);
userCardRoutes.post('/play-card/reverse-card', playReverseCardController);
userCardRoutes.post('/play-card/draw-card', drawCardController)
userCardRoutes.post('/current-status', currentStatusGameController);

export default userCardRoutes;
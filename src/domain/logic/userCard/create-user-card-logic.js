import { CredentialError } from "../../error/credential-errors.js";
import { NotFoundError } from "../../error/general-errors.js";
import { ThereAreNotSuficientCards } from "../../error/user-card-error.js";
import { Either } from "../../utils/monad-logic.js";
import { validateData } from "../../utils/validate-data.js";
import { USER_CARD_REQUIRED_FIELDS } from "../../utils/constants/required-fields.js";

export function makeCreateUserCardLogic({ 
    getUserByUserNameDB, 
    getAllCardsDB, 
    createUserCardDB, 
    createDiscardPileDB 
  }) {
    return async function createUserCardLogic(data) {
      if (!validateData(data, USER_CARD_REQUIRED_FIELDS)) {
        return Either.Left(CredentialError(data));
      }
  
      const { players, cardsPerPlayer, idGameRule } = data;
      const userIds = [];
      const usernames = [];
  
      // 1. Validar usuarios
      for (const username of players) {
        const user = await getUserByUserNameDB(username);
        if (!user) return Either.Left(NotFoundError("User", { username }));
        userIds.push(user.idUser);
        usernames.push(user.userName);
      }
  
      // 2. Obtener todas las cartas
      const cards = await getAllCardsDB();
  
      // 3. Construir el deck con repeticiones
      const deck = [];
      for (const card of cards) {
        const repeats = card.color === "Wild" ? 4 : 2;
        for (let i = 0; i < repeats; i++) {
          deck.push(card);
        }
      }
  
      // Aux: sacar una carta aleatoria del deck
      function drawRandomCard(deck) {
        const index = Math.floor(Math.random() * deck.length);
        const card = deck[index];
        deck.splice(index, 1);
        return card;
      }
  
      // 4. Repartir cartas y guardar en DB
      const playerCardsById = {}; 
      for (let i = 0; i < userIds.length; i++) {
        const userId = userIds[i];
        playerCardsById[userId] = [];
        for (let j = 0; j < cardsPerPlayer; j++) {
          if (deck.length === 0) return Either.Left(ThereAreNotSuficientCards());
  
          const card = drawRandomCard(deck);
  
          const userCardData = { 
            idUser: userId, 
            idGameRule, 
            idCard: card.idCard 
          };
  
          playerCardsById[userId].push({ 
            ...userCardData, 
            card: `${card.color} ${card.value}` 
          });
  
          await createUserCardDB(userCardData);
        }
      }
  
      // 5. Construir respuesta usando usernames
      const playerCardsByUsername = {};
      for (let i = 0; i < userIds.length; i++) {
        const userId = userIds[i];
        const username = usernames[i];
        playerCardsByUsername[username] = playerCardsById[userId].map(c => c.card);
      }
  
      // 6. Escoger la primera carta de la pila de descartes
      let discardCard = null;
      if (deck.length > 0) {
        discardCard = drawRandomCard(deck);
      }
      if (!discardCard) return Either.Left(ThereAreNotSuficientCards());
  
      // El "System" pone la carta inicial
      const systemUser = await getUserByUserNameDB("System");
      await createDiscardPileDB({
        idGameRule,
        idUser: systemUser.idUser,
        idCard: discardCard.idCard
      });
  
      // 7. Respuesta final
      return Either.Right({
        message: "Cards dealt successfully",
        players: playerCardsByUsername,
        discardPile: `${discardCard.color} ${discardCard.value}`
      });
    };
  }
export function getCountCardOcurrences(cards, discardedCards, cardsGivenToPlayers) {
  const totalCount = {};
  cards.forEach(card => {
    const idCard = card.idCard;
    if (idCard !== undefined) totalCount[idCard] = 0;
  });

  const allDiscardedCardIds = discardedCards.map(c => c.idCard);
  const playerCardIds = cardsGivenToPlayers.map(c => c.idCard);

  [...allDiscardedCardIds, ...playerCardIds].forEach(id => {
    if (totalCount[id] !== undefined) {
      totalCount[id] += 1;
    }
  });

  return totalCount;
}

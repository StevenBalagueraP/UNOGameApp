export function getCountCardsByUser(cardsGivenToPlayers = []) {
    const countByUser = {};
  
    cardsGivenToPlayers.forEach(({ idUser }) => {
      if (!countByUser[idUser]) {
        countByUser[idUser] = 0;
      }
      countByUser[idUser] += 1;
    });
  
    return countByUser;
  }
  
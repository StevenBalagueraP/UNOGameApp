import { SPECIAL_VALUE_CARDS_FIELDS } from "./constants/required-fields.js";

export function drawAvailableCard(cards, totalCardOcurrences){
    const lengthCards = cards.length;
    let isGeneratedCard = false;
    let randomCard = 0;
    while (isGeneratedCard === false){
      const randomIndex = Math.floor(Math.random() * lengthCards);
      randomCard = cards[randomIndex];
      console.log("card", JSON.stringify(randomCard, null, 2));
      let amount = 2;

      if (SPECIAL_VALUE_CARDS_FIELDS.includes(randomCard.value)){
        amount = 4;
      }
      console.log("amount", amount);
      console.log("totalcountindex:", totalCardOcurrences[randomCard.idCard]);
      if ( amount > totalCardOcurrences[randomCard.idCard] ){
          console.log("Was UpdatedSuccesfully");
          isGeneratedCard = true;
      }
    }
    return randomCard
}
export const IsNotInUserHand = (value) => ({
    type: 'IsNotInUserHand',
    message: `The card with id ${value} is not in the user's hand`,
    value,
    status: 400
  });
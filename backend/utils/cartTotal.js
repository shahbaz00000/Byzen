export const calculateSubAndDiscount = (items) => {
  let subTotal = 0;
  let totalDiscount = 0;
  let total = 0;

  for(let item of items){
    subTotal = subTotal + (item.product.price * item.quantity);
  }

  total = subTotal;

  return { subTotal, totalDiscount, total };
};

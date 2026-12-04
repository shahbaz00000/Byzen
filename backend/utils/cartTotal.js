export const calculateSubAndDiscount = (items) => {
  let subTotal = 0;
  let totalDiscount = 0;

   for (const item of items) {
    const productPrice = item.product.price;
    const productDiscount = item.product.discount || 0;
    const quantity = item.quantity;
    subTotal += productPrice * quantity;
    totalDiscount += productDiscount * quantity;
  }

  const total = subTotal - totalDiscount;

  return { subTotal, totalDiscount, total };
};
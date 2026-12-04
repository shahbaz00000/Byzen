const calculateTotalOrderPrice = (items) => {
    let subPrice = 0;
    let shippingPrice = 0;
    let taxPrice = 0;

    items.forEach((item) => {
        subPrice += item.price * item.quantity;
    });

    if(subPrice > 500){
        shippingPrice = 0;
    } else {
        shippingPrice = 100;
    }

    taxPrice = subPrice * 0.18;

    const totalPrice = subPrice + shippingPrice + taxPrice;

    return { shippingPrice, taxPrice, totalPrice };
};
export default calculateTotalOrderPrice;
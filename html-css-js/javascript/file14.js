const order = {
    orderid: "o1",
    customername: "john",
    productname: "laptop",
    price: 4500,
};
console.log(order.orderid)
console.log(order.customername)
console.log(order.productname)
console.log(order.price)


console.log("...")

// ...order  is the extension of the above order , the content which
// are present in the order is also present obj
const obj= {...order,status: "pending"}
console.log(obj)
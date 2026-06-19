alert("welcome to our AtoZ food Hotel");

confirm("Do you want to order food?");

prompt("Please enter your name");

let details = {
    hotelname: "AtoZ food Hotel",
    location: "New York",
    fooditems: ["Pizza", "Burger", "Pasta", "Salad"],
    pizza : 150,
    burger : 100,
    pasta : 120,
    salad : 80
}

console.log(`Hotel Name : ${details.hotelname}`);
console.log(`Location : ${details.location}`);
console.log(`Food Items : ${details.fooditems}`);
alert("you can order any 1 food item from the below list ");
console.log(`1.Pizza 2.Burger 3.Pasta 4.Salad`);

console.log("foods you are ordered");
console.log("pizza-2,pasta-3");

details.pizza *= 2;
details.pasta *= 3;

totalbill = details.pizza + details.pasta;
console.log(`Total Bill : ${totalbill}`);

let paidamount = prompt("Please enter the amount you paid");

(paidamount>=totalbill)? alert("Thank you for your payment"): alert("Please pay the remaining amount");









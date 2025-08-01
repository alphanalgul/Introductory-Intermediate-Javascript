
function calc_num_bottles(mon,milk_p)
{
   var num_bottles = Math.floor(mon / milk_p);
   return num_bottles;
}

var money = prompt("Enter the ammount of money you have:");

var milk_price = prompt("Enter the price of milk:");

var bottles = calc_num_bottles(money,milk_price);

alert("You can buy " + bottles + " bottles of milk");
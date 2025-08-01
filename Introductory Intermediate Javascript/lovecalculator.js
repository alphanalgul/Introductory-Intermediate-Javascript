function lovecalculator()
{
    var percentage = Math.random();
    percentage = percentage * 100;
    percentage = Math.floor(percentage) + 1;
    return percentage;
}

var name1 = prompt("Enter the name of the first person:");
var name2 = prompt("Enter the name of the second person:");

var p = lovecalculator();

alert("The probability of " + name1 +" and " + name2 + " falling in love is: " + p +"%");

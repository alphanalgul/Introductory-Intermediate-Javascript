var names_arr = ["Angela", "Ben", "Jenny", "Michael", "Chloe"];

function whosPaying(names)
{

var n = Math.random();
n = n * names.length;
n = Math.floor(n);
alert(names[n] + " is going to buy lunch today! ");

}

whosPaying(names_arr);
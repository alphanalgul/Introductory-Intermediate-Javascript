var name = prompt("What is your name?");
var first = name.slice(0,1);
first = first.toUpperCase();
var len = name.length;
var rest = name.slice(1,len);
rest = rest.toLowerCase();
alert("Welcome! " + first + rest);
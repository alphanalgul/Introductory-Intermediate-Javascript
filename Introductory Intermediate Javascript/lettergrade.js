var grade = prompt("Enter your grade:");

if(grade>100)
{
    alert("Please enter a valid grade!");
}

else if(grade>=90)
{
    alert("You passed with an AA! Congrats!");
}

else if(grade>=85)
{
    alert("You passed with a BA! Congrats!")
}

else if(grade>=80)
{
    alert("You passed with a BB! Congrats!");
}

else if(grade>=75)
{
    alert("You passed with a CB!");
}

else if(grade>=70)
{
    alert("You passed with a CC!");
}

else if(grade>=65)
{
    alert("You passed with a DC.");
}

else if(grade>=60)
{
    alert("You passed with a DD.")
}

else if(grade>=50)
{
    alert("You failed with an FD! Better luck next time!");
}

else if(grade>=0)
{
    alert("You failed with an FF. Better luck next time!");
}

else
{
    alert("Please enter a valid grade!");
}
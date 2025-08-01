function beers()
{
    var i = 99;
    while(i>1)
        {
        alert( (i) +" bottles of beer on the wall, " + (i) + " bottles of beer. Take one down and pass it around, " 
        + (i-1) +  " bottles of beer on the wall.");
        i--;
    }
    if(i==1)
    {
        alert("1 bottle of beer on the wall, 1 bottle of beer.Take one down and pass it around, no more bottles of beer on the wall.")
        i--;
    }
    if(i==0)
    {
        alert("No more bottles of beer on the wall, no more bottles of beer.Go to the store and buy some more, 99 bottles of beer on the wall.")
        i--;
    }
}
beers();
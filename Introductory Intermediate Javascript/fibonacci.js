function fibonacciGenerator(n)
{
    var fibo_array = [];
        for(var i = 0; i<n; i++)
        {
            if(i === 0)
                {
                    fibo_array = [0];
                }
            else if(i === 1)
                {
                    fibo_array = [0,1];
                }
            else
                {
                   var add = fibo_array[i-1] + fibo_array[i-2];
                   fibo_array.push(add);
                }
        }
        return fibo_array;
}

var num = prompt("Enter a number n to see the first n fibonacci numbers:");
var result = fibonacciGenerator(num);
alert(result);
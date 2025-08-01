function bmiCalculator (weight, height) {
    bmi = weight / (Math.pow(height,2));
    var interpretation;
    if(bmi<18.5)
    {
        interpretation = "Your BMI is " + bmi + " , so you are underweight";
    }
    else if(bmi<25)
    {
        interpretation = "Your BMI is " + bmi + " , so you have a normal weight";
    }
    else
    {
        interpretation = "Your BMI is " + bmi + " , so you are overweight";
    }
    return interpretation;
}

var w = prompt("Enter your weight:");
var h = prompt("Enter your height:");
var result = bmiCalculator(w,h);

alert(result);

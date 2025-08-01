function bmi_calculator(w,h)
{
    BMI = w / (Math.pow(h,2));
    return BMI;
}

var weight = prompt("Enter your weight(in kg): ");
var height = prompt("Enter your height(in m):")

var bmi = bmi_calculator(weight,height);
alert("Your BMI(Body Mass Index) is: " + bmi);
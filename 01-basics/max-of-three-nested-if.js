// Find the maximum of three numbers using nested if statements
let a = parseInt(prompt("Enter first number:"));
let b = parseInt(prompt("Enter second number:"));
let c = parseInt(prompt("Enter third number:"));

if (a >= b)
{
    if (a >= c)
    {
        alert("Maximum number is: " + a);
    }
    else
    {
        alert("Maximum number is: " + c);
    }
}
else
{
    if (b >= c)
    {
        alert("Maximum number is: " + b);
    }
    else
    {
        alert("Maximum number is: " + c);
    }
}

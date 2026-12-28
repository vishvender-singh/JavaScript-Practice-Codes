// Check if a number is 3-digit and reduce the sum of its digits to a single digit
let num = parseInt(prompt("Enter a 3-digit number:"));

if (num > 99 && num < 1000)
{
    let d1 = num % 10;
    let d2 = parseInt(num / 10) % 10;
    let d3 = parseInt(num / 100);
    let sum = d1 + d2 + d3;

    if (sum > 9)
    {
        sum = (sum % 10) + parseInt(sum / 10);
    }

    if (sum > 9)
    {
        sum = (sum % 10) + parseInt(sum / 10);
    }

    alert("Single-digit sum is: " + sum);
}
else
{
    alert("Please enter a valid 3-digit number.");
}

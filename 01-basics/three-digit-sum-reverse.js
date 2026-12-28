// Check if a number is 3-digit, then print the sum of its digits and its reverse
let num = parseInt(prompt("Enter a 3-digit number:"));

if (num > 99 && num < 1000)
{
    let d1 = num % 10;
    let d2 = parseInt(num / 10) % 10;
    let d3 = parseInt(num / 100);

    let sum = d1 + d2 + d3;
    let rev = (d1 * 100) + (d2 * 10) + d3;

    alert("Sum of digits is: " + sum);
    alert("Reverse is: " + rev);
}
else
{
    alert("Please enter a valid 3-digit number.");
}

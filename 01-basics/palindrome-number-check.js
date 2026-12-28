// Check whether a user-provided number is a palindrome
let num = parseInt(prompt("Enter a number:"));
let original = num;
let rev = 0;

while (num > 0)
{
    let digit = num % 10;
    rev = (rev * 10) + digit;
    num = parseInt(num / 10);
}

if (original === rev && original >= 0)
{
    alert(original + " is a palindrome number");
}
else
{
    alert(original + " is not a palindrome number");
}

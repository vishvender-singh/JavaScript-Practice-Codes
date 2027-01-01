// Check whether a 3-digit number is an Armstrong number using a function
function isArmstrong(num)
{
    let original = num;
    let sum = 0;

    while (num > 0)
    {
        let digit = num % 10;
        sum = sum + (digit * digit * digit);
        num = parseInt(num / 10);
    }

    return sum === original;
}

let num = Number(prompt("Enter a 3-digit number:"));

if (isArmstrong(num))
{
    alert(num + " is an Armstrong number");
}
else
{
    alert(num + " is not an Armstrong number");
}

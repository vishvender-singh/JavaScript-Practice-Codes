// Check whether a number is a perfect number using a function
function isPerfect(num)
{
    let sum = 0;

    for (let i = 1; i <= num / 2; i++)
    {
        if (num % i === 0)
        {
            sum = sum + i;
        }
    }

    return sum === num && num > 0;
}

let num = Number(prompt("Enter a number:"));

if (isPerfect(num))
{
    alert(num + " is a perfect number");
}
else
{
    alert(num + " is not a perfect number");
}

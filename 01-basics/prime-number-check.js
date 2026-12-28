// Check whether a user-provided number is prime using a for loop
let num = parseInt(prompt("Enter a number:"));
let isPrime = true;

if (num <= 1)
{
    isPrime = false;
}
else
{
    for (let i = 2; i <= num / 2; i++)
    {
        if (num % i === 0)
        {
            isPrime = false;
            break;
        }
    }
}

if (isPrime)
{
    alert(num + " is a prime number");
}
else
{
    alert(num + " is not a prime number");
}

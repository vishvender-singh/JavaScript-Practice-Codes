// Read 10 numbers from the user in a loop and find the maximum number
let max;

for (let i = 1; i <= 10; i++)
{
    let num = parseFloat(prompt("Enter number " + i + ":"));

    if (i === 1 || num > max)
    {
        max = num;
    }
}

alert("Maximum number is: " + max);

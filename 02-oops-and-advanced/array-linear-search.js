// Search for a target element in an array of 10 numbers using linear search
let arr = [];
let pos = -1;

for (let i = 0; i < 10; i++)
{
    arr[i] = Number(prompt("Enter number " + (i + 1) + ":"));
}

let value = Number(prompt("Enter number to search:"));

for (let i = 0; i < 10; i++)
{
    if (arr[i] === value)
    {
        pos = i + 1;
        break;
    }
}

if (pos === -1)
{
    alert("No data found");
}
else
{
    alert("Data found at position: " + pos);
}

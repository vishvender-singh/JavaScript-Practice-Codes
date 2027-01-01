// Sort an array of 10 numbers in ascending order
let arr = [];

for (let i = 0; i < 10; i++)
{
    arr[i] = Number(prompt("Enter number " + (i + 1) + ":"));
}

for (let i = 0; i < arr.length - 1; i++)
{
    for (let j = i + 1; j < arr.length; j++)
    {
        if (arr[i] > arr[j])
        {
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
}

document.write("Sorted array:<br>");
for (let i = 0; i < arr.length; i++)
{
    document.write(arr[i] + "<br>");
}

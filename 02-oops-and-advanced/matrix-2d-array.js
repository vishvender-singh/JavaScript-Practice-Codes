// Create a 3x3 2D array from user input and display it in matrix format
let rows = 3;
let cols = 3;
let matrix = [];

for (let i = 0; i < rows; i++)
{
    matrix[i] = [];
    for (let j = 0; j < cols; j++)
    {
        matrix[i][j] = Number(prompt("Enter value for [" + i + "][" + j + "]:"));
    }
}

for (let i = 0; i < rows; i++)
{
    for (let j = 0; j < cols; j++)
    {
        document.write(matrix[i][j] + "&nbsp;&nbsp;");
    }
    document.write("<br>");
}

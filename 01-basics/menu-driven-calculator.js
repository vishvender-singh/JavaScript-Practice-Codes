// Perform basic arithmetic operations using a menu-driven switch statement
let choice = parseInt(prompt("Enter your choice:\n1. Add\n2. Subtract\n3. Multiply\n4. Divide"));

if (choice >= 1 && choice <= 4)
{
    let a = parseFloat(prompt("Enter first number:"));
    let b = parseFloat(prompt("Enter second number:"));

    switch (choice)
    {
        case 1:
            alert("Addition is: " + (a + b));
            break;
        case 2:
            alert("Subtraction is: " + (a - b));
            break;
        case 3:
            alert("Multiplication is: " + (a * b));
            break;
        case 4:
            if (b !== 0)
            {
                alert("Division is: " + (a / b));
            }
            else
            {
                alert("Cannot divide by zero");
            }
            break;
    }
}
else
{
    alert("Invalid choice");
}

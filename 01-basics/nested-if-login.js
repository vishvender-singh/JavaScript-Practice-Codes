// Validate username and password using nested if statements
let uname = prompt("Enter username:");
let pass = prompt("Enter password:");

if (uname === "admin")
{
    if (pass === "123")
    {
        alert("Login successful");
    }
    else
    {
        alert("Invalid password");
    }
}
else
{
    alert("Invalid username");
}

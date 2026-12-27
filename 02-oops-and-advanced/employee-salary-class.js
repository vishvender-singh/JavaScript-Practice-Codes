// Calculate an employee's total salary using class properties and methods
class Employee
{
    #id;
    #name;
    #basicSalary;
    #commission;
    #totalSalary;

    getData()
    {
        this.#id = Number(prompt("Enter Employee ID:"));
        this.#name = prompt("Enter Employee Name:");
        this.#basicSalary = Number(prompt("Enter Basic Salary:"));
        this.#commission = Number(prompt("Enter Commission:"));
    }

    calculateSalary()
    {
        this.#totalSalary = this.#basicSalary + this.#commission;
    }

    showData()
    {
        document.write("<br>Employee ID: " + this.#id);
        document.write("<br>Name: " + this.#name);
        document.write("<br>Basic Salary: " + this.#basicSalary);
        document.write("<br>Commission: " + this.#commission);
        document.write("<br>Total Salary: " + this.#totalSalary);
    }
}

let emp = new Employee();
emp.getData();
emp.calculateSalary();
emp.showData();

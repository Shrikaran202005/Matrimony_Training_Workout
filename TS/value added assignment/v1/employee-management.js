"use strict";
var EmployeeStatus;
(function (EmployeeStatus) {
    EmployeeStatus["Active"] = "ACTIVE";
    EmployeeStatus["Inactive"] = "INACTIVE";
})(EmployeeStatus || (EmployeeStatus = {}));
class EmployeeService {
    employees = [];
    addEmployee(employee) {
        this.employees.push(employee);
    }
    //Fix 1 & 2
    getEmployeeById(id) {
        return this.employees.find(emp => emp.id === id);
    }
    // Fix 3
    calculateBonus(employee) {
        return employee.salary ? employee.salary * 0.10 : 0;
    }
    // Fix 4
    printEmployee(employee) {
        console.log(employee.name.toUpperCase());
    }
}
const employeeService = new EmployeeService();
employeeService.addEmployee({
    id: 101,
    name: "Rahul",
    department: "Engineering"
});
employeeService.addEmployee({
    id: 102, // Fix 5
    name: "Priya",
    department: "QA",
    salary: 50000
});
const employee = employeeService.getEmployeeById(101);
// Fix 6
if (employee) {
    console.log(employee.department);
    console.log(employeeService.calculateBonus(employee));
    employeeService.printEmployee(employee);
}
else {
    console.log("Employee not found.");
}

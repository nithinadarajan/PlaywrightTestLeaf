//output done

// ===== Task 1: Type Alias =====
// A type alias gives a reusable name to an object shape.
// Any object typed as Employee must have id, name and department.
type Employee = {
  id: number;
  name: string;
  department: string;
};

const employee: Employee = {
  id: 101,
  name: "Anbu",
  department: "QA",
};


// ===== Task 2: Union Type =====
// A union type (|) allows a value to be ONE of several types.
// EmployeeId can be a number OR a string.
type EmployeeId = number | string;

let employeeId1: EmployeeId = 101;       // numeric ID
let employeeId2: EmployeeId = "EMP102";  // string ID


// ===== Task 3: Intersection Type =====
// An intersection type (&) COMBINES types.
// The result must have ALL properties from both types.
type EmployeeDetails = {
  employeeName: string;
  department: string;
};

type ProjectDetails = {
  projectName: string;
  projectCode: string;
};

// EmployeeProject = employeeName + department + projectName + projectCode
// The properties are reused, not redefined.
type EmployeeProject = EmployeeDetails & ProjectDetails;

const employeeProject: EmployeeProject = {
  employeeName: "Anbu",
  department: "QA",
  projectName: "Playwright Automation",
  projectCode: "PRJ-2026-01",
};


// ===== Task 4: Display the Data =====
console.log("--- Employee (Type Alias) ---");
console.log(employee);
console.log(`ID: ${employee.id}, Name: ${employee.name}, Department: ${employee.department}`);

console.log("--- Employee IDs (Union Type) ---");
console.log("Numeric ID:", employeeId1);
console.log("String ID:", employeeId2);

console.log("--- Employee Project (Intersection Type) ---");
console.log(employeeProject);
console.log(
  `${employeeProject.employeeName} (${employeeProject.department}) works on ` +
  `${employeeProject.projectName} [${employeeProject.projectCode}]`
);
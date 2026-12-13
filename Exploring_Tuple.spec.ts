//12th November 2026 - output done

// any-unknown-tuple.ts

// ======================= TASK 1: any =======================
// "any" turns off type checking, so the variable can hold any value.

// Example 1: the same variable holds a string, then a number, then a boolean
let flexibleValue: any = "Testleaf";
console.log("any (string):", flexibleValue);

flexibleValue = 100;
console.log("any (number):", flexibleValue);

flexibleValue = true;
console.log("any (boolean):", flexibleValue);

// Example 2: operations on "any" are not checked by TypeScript
let anyText: any = "playwright";
console.log("any operation:", anyText.toUpperCase()); // works: it is a string

anyText = 50;
// anyText.toUpperCase();  // compiles, but crashes at runtime: toUpperCase is not a function
console.log("any arithmetic:", anyText + 10); // 60


// ===================== TASK 2: unknown =====================
// "unknown" accepts any value, but you must check the type before using it.

// Example 1: string, narrowed with typeof
let unknownText: unknown = "Playwright";
// console.log(unknownText.toUpperCase());  // ERROR: 'unknownText' is of type 'unknown'
if (typeof unknownText === "string") {
  console.log("unknown (string):", unknownText.toUpperCase());
}

// Example 2: number, narrowed before arithmetic
let unknownNumber: unknown = 25;
// console.log(unknownNumber * 2);  // ERROR: 'unknownNumber' is of type 'unknown'
if (typeof unknownNumber === "number") {
  console.log("unknown (number):", unknownNumber * 2);
}

// Example 3: boolean, handled safely
let unknownFlag: unknown = false;
if (typeof unknownFlag === "boolean") {
  console.log("unknown (boolean):", unknownFlag ? "Enabled" : "Disabled");
}

// Example 4: a function that safely handles any kind of input
function describeValue(input: unknown): string {
  if (typeof input === "string") {
    return `String of length ${input.length}`;
  } else if (typeof input === "number") {
    return `Number: ${input}`;
  } else if (typeof input === "boolean") {
    return `Boolean: ${input}`;
  } else {
    return "Unsupported type";
  }
}
console.log(describeValue("Testleaf"));
console.log(describeValue(42));
console.log(describeValue(true));
console.log(describeValue([1, 2]));


// ====================== TASK 3: tuples ======================
// A tuple has a fixed number of elements, and each position has its own type.

// Example 1: name and age
let person: [string, number] = ["Nithi", 30];
console.log("Tuple person:", person);

// Example 2: string, number and boolean
let courseInfo: [string, number, boolean] = ["Playwright", 12, true];
console.log("Tuple course:", courseInfo);

// Example 3: employee details (ID, name, department)
let employee: [number, string, string] = [101, "Anbu", "QA"];

// Access elements using their index
console.log("Employee ID:", employee[0]);
console.log("Employee name:", employee[1]);
console.log("Employee department:", employee[2]);

// Destructuring: split the tuple into separate variables
let [employeeId, employeeName, employeeDepartment] = employee;
console.log(`Destructured: ${employeeId}, ${employeeName}, ${employeeDepartment}`);

let [courseName, durationInWeeks, isActive] = courseInfo;
console.log(`Course: ${courseName}, ${durationInWeeks} weeks, active: ${isActive}`);

// Tuple vs normal array
let normalArray: (string | number)[] = ["Anbu", 101, "QA", 5, "extra"];
// A normal array: any length, any order of string/number
console.log("Normal array:", normalArray);

// A tuple: fixed length and a fixed type at each position
// employee = ["Anbu", 101, "QA"];       // ERROR: string is not assignable to number at position 0
// employee = [101, "Anbu"];             // ERROR: missing the 3rd element
// employee = [101, "Anbu", "QA", 5];    // ERROR: too many elements
// console.log(employee[3]);             // ERROR: no element at index 3
employee = [102, "Priya", "Dev"];        // OK: same shape and types
console.log("Updated tuple:", employee);
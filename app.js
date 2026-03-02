// Step 1: Radius lena
let r = Number(prompt("Enter radius of the circle:"));

// Step 2: Diameter nikalna
let diameter = 2 * r;

// Step 3: Circumference nikalna (2πr)
let circumference = 2 * Math.PI * r;

// Step 4: Area nikalna (πr^2)
let area = Math.PI * r * r;

// Step 5: Result show karna
alert(
  "Radius: " + r +
  "\nDiameter: " + diameter +
  "\nCircumference: " + circumference +
  "\nArea: " + area
);
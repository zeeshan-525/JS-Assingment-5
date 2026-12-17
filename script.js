// ==========================================
// JavaScript Assignment #5 - Conditional Statements (if / else)
// ==========================================

// ------------------------------------------
// Step 2: Employee Login System
// ------------------------------------------
// Employee logs in only if isPasswordCorrect is true.
console.log("--- Step 2: Employee Login System ---");
let isPasswordCorrect = true;

if (isPasswordCorrect) {
  console.log("Login Successful"); // Runs because isPasswordCorrect is true
} else {
  console.log("Incorrect Password"); // Runs only if isPasswordCorrect is false
}

// ------------------------------------------
// Step 3: Online Order Approval
// ------------------------------------------
// Store approves the order if payment succeeded; otherwise rejects it.
console.log("\n--- Step 3: Online Order Approval ---");
let isPaymentDone = true;

if (isPaymentDone) {
  console.log("Order Approved"); // Runs because payment is complete (true)
} else {
  console.log("Order Rejected"); // Runs if payment failed or is incomplete (false)
}

// ------------------------------------------
// Step 4: Student Result System
// ------------------------------------------
// Strict check: marks > 50 is Pass, otherwise Fail (50 itself counts as Fail).
console.log("\n--- Step 4: Student Result System ---");
let marks = 76;

if (marks > 50) {
  console.log("Marks:", marks, "-> Pass"); // Runs because 76 > 50 is true
} else {
  console.log("Marks:", marks, "-> Fail"); // Runs if marks is 50 or below
}

// ------------------------------------------
// Step 5: Office Attendance Check
// ------------------------------------------
// Marks Present if employee arrived on time; otherwise Late / Absent.
console.log("\n--- Step 5: Office Attendance Check ---");
let isOnTime = false;

if (isOnTime) {
  console.log("Present");
} else {
  console.log("Late / Absent"); // Runs because isOnTime is false
}

// ------------------------------------------
// Step 6: Discount Eligibility
// ------------------------------------------
// Applies discount only for premium users.
console.log("\n--- Step 6: Discount Eligibility ---");
let isPremiumUser = true;

if (isPremiumUser) {
  console.log("Discount Applied"); // Runs because isPremiumUser is true
} else {
  console.log("No Discount Available");
}

// ------------------------------------------
// Step 7: Multiple Conditions (else if) - Performance Rating
// ------------------------------------------
// Checks highest score range first so scores >= 90 do not match >= 70 early.
console.log("\n--- Step 7: Employee Performance Rating ---");
let performanceScore = 84;

if (performanceScore >= 90) {
  console.log("Score:", performanceScore, "-> Excellent");
} else if (performanceScore >= 70) {
  console.log("Score:", performanceScore, "-> Good"); // Runs because 84 < 90 is false, and 84 >= 70 is true
} else if (performanceScore >= 50) {
  console.log("Score:", performanceScore, "-> Average");
} else {
  console.log("Score:", performanceScore, "-> Poor");
}

// ------------------------------------------
// Testing Different Cases (Changing Variable Values)
// ------------------------------------------
console.log("\n--- Testing Different Cases ---");

// Test 1: Login with wrong password
isPasswordCorrect = false;
if (isPasswordCorrect) {
  console.log("Test 1 (Login): Login Successful");
} else {
  console.log("Test 1 (Login): Incorrect Password"); // false -> enters else block
}

// Test 2: Order with unpaid payment
isPaymentDone = false;
if (isPaymentDone) {
  console.log("Test 2 (Order): Order Approved");
} else {
  console.log("Test 2 (Order): Order Rejected"); // false -> enters else block
}

// Test 3: Student result boundary value (marks = 50)
marks = 50;
if (marks > 50) {
  console.log("Test 3 (Result, 50): Pass");
} else {
  console.log("Test 3 (Result, 50): Fail"); // 50 > 50 is false -> Fail
}

// Test 4: Attendance when arriving on time
isOnTime = true;
if (isOnTime) {
  console.log("Test 4 (Attendance): Present"); // true -> enters if block
} else {
  console.log("Test 4 (Attendance): Late / Absent");
}

// Test 5: Discount for non-premium user
isPremiumUser = false;
if (isPremiumUser) {
  console.log("Test 5 (Discount): Discount Applied");
} else {
  console.log("Test 5 (Discount): No Discount Available"); // false -> enters else block
}

// Test 6: Performance rating - Excellent
performanceScore = 95;
if (performanceScore >= 90) {
  console.log("Test 6 (Score 95): Excellent"); // 95 >= 90 is true
} else if (performanceScore >= 70) {
  console.log("Test 6 (Score 95): Good");
} else if (performanceScore >= 50) {
  console.log("Test 6 (Score 95): Average");
} else {
  console.log("Test 6 (Score 95): Poor");
}

// Test 7: Performance rating - Average
performanceScore = 60;
if (performanceScore >= 90) {
  console.log("Test 7 (Score 60): Excellent");
} else if (performanceScore >= 70) {
  console.log("Test 7 (Score 60): Good");
} else if (performanceScore >= 50) {
  console.log("Test 7 (Score 60): Average"); // 60 < 70, but 60 >= 50 is true
} else {
  console.log("Test 7 (Score 60): Poor");
}

// Test 8: Performance rating - Poor
performanceScore = 35;
if (performanceScore >= 90) {
  console.log("Test 8 (Score 35): Excellent");
} else if (performanceScore >= 70) {
  console.log("Test 8 (Score 35): Good");
} else if (performanceScore >= 50) {
  console.log("Test 8 (Score 35): Average");
} else {
  console.log("Test 8 (Score 35): Poor"); // Falls through all conditions to else
}

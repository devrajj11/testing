export function addition(a: number, b: number) {
  return a + b;
}

export function subtraction(a: number, b: number) {
  return a - b;
}

export function multiplication(a: number, b: number){
  return a*b;
}

export function getValue(){
  return null;
}

export function getUndefinedValue(){
  return undefined;
}

export class Calculator{
  private result = 0;

  add(value: number){
    this.result += value;
  }

  subtract(value: number){
    this.result -= value;
  }

  multiply(value: number){
    this.result *= value;
  }

  divide(value: number){
    if(value === 0){
      throw new Error("Cannot divide by zero");
    }

    this.result /= value;
  }

  reset(){
    this.result = 0;
  }

  getResult(){
    return this.result;
  }
}

export function getNumbers(){
  return [1,2,3,4,5];
};

export function getMessage(){
  return "Welcome to Vitest";
};

export function getSubjects(){
  return ["Math", "Science", "English", "History"];
};

export function getStudent(){
  return {
    id: 1,
    name: "Rahul",
    age: 22,
    city: "Delhi",
    course: "Computer Science",
  };
};

export function getEmployee(){
  return {
    id: 10,
    name: "Alice",
    address: {
      city: "London",
      country: "UK",
    },
  };
}

export function getScore(){
  return 85;
};

export function getAge(){
  return 25;
};

export function getItemsCount(){
  return 7;
};

export function getSalary() {
  return 45000;
}

export function getDownloads() {
  return 1200;
}

export function getPassingMarks() {
  return 40;
}

export function getMinimumAge() {
  return 18;
}

export function getWalletBalance() {
  return 1000;
}

export function getAttendancePercentage() {
  return 75;
}

export function getRequiredExperience() {
  return 2;
}

export function getTemperature() {
  return 32;
}

export function getPrice() {
  return 799;
}

export function getFailedTests() {
  return 2;
}

export function getFileSize() {
  return 8;
}

export function getPendingTasks() {
  return 3;
}

export function getBatteryPercentage() {
  return 20;
}

export function getMaximumRetries() {
  return 3;
}

export function getDiscountPercentage() {
  return 15;
}

export function getCartItems() {
  return 10;
}

export function getWarningsCount() {
  return 5;
}

export function getTotalPrice() {
  return 0.1 + 0.2;
}

export function getCircleValue() {
  return 3.14159265359;
}

export function getDiscountedPrice() {
  return 99.999;
}

export function getTaxAmount() {
  return 19.995;
}

export function getAverageRating() {
  return 4.499;
}

export function getEmail() {
  return "rahul@example.com";
}

export function getUsername() {
  return "rahul123";
}

export function getWelcomeMessage() {
  return "Welcome to Vitest Testing";
}

export function getWebsite() {
  return "https://www.google.com";
}

export function getPassword() {
  return "Admin123";
}

export function getCompanyEmail() {
  return "employee@company.com";
}

export function getDocumentName() {
  return "report.pdf";
}

export function getImageName() {
  return "profile.png";
}

export function getSecureWebsite() {
  return "https://openai.com";
}

export function getAdminName() {
  return "Admin";
}

export function getProductCode() {
  return "P12345";
}

export function getCity() {
  return "delhi";
}

export function getEmployeeId() {
  return "emp123";
}

export function getOrderNumber() {
  return "ORD123";
}

export function getOtp() {
  return "456789";
}

export function getDepartment() {
  return "Finance";
}

export function getUsernameRegex() {
  return "john123";
}

export function getInvoiceNumber() {
  return "INV-2026";
}

export function processOrder(
  orderId: number,
  calllback: (message: string) => void 
){
  calllback(`Order ${orderId} processed`);
}

export function calculateAndNotify(
  a: number,
  b: number,
  callback: (result: number) => void
) {
  callback(a+b);
}
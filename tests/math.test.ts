import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  beforeAll,
  afterAll,
  test,
  vi,
} from "vitest";

import {
  addition,
  subtraction,
  multiplication,
  Calculator,
  getValue,
  getUndefinedValue,
  getNumbers,
  getMessage,
  getSubjects,
  getStudent,
  getEmployee,
  getScore,
  getAge,
  getItemsCount,
  getSalary,
  getDownloads,
  getPassingMarks,
  getMinimumAge,
  getWalletBalance,
  getAttendancePercentage,
  getRequiredExperience,
  getTemperature,
  getFailedTests,
  getPrice,
  getFileSize,
  getPendingTasks,
  getBatteryPercentage,
  getMaximumRetries,
  getDiscountPercentage,
  getCartItems,
  getWarningsCount,
  getTotalPrice,
  getCircleValue,
  getDiscountedPrice,
  getTaxAmount,
  getAverageRating,
  getEmail,
  getUsername,
  getWelcomeMessage,
  getWebsite,
  getPassword,
  getCompanyEmail,
  getDocumentName,
  getImageName,
  getSecureWebsite,
  getAdminName,
  getProductCode,
  getCity,
  getEmployeeId,
  getOrderNumber,
  getOtp,
  getDepartment,
  getUsernameRegex,
  getInvoiceNumber,
  processOrder,
  calculateAndNotify,
} from "../src/math";

// describe("add()", () => {
//     it("adds positive numbers", () => {
//         expect(add(2,3)).toBe(5);
//     });

//     it("adds negative numbers", () => {
//         expect(add(-1,-2)).toBe(-3);
//     });

//     it("adds zero", () => {
//         expect(add(5,0)).toBe(5);
//     })
// });

// describe("subtract()", () => {
//     it("subtracts two number", () => {
//         expect(subtract(5,3)).toBe(2);
//     });
// });

// Arrange–Act–Assert (AAA)

it("description", () => {
  // Arrange
  const a = 2;
  const b = 3;

  // Act
  const result = addition(a, b);

  // Assert
  expect(result).toBe(5);
});

describe("multiply", () => {
  it("multiply two numbers", () => {
    expect(multiplication(5, 3)).toBe(15);
  });

  it("multiply with zero", () => {
    expect(multiplication(5, 0)).toBe(0);
  });

  it("multiply with negative number", () => {
    expect(multiplication(5, -5)).toBe(-25);
  });
});

it("description", () => {
  // Arrange
  const a = 7;
  const b = 5;

  // Act
  const result = multiplication(a, b);

  // Assert
  expect(result).toBe(35);
});

let calculator: Calculator;

describe("calculator", () => {
  beforeAll(() => {
    console.log("Starting Calculator tests");
  });

  beforeEach(() => {
    calculator = new Calculator();
  });

  afterEach(() => {
    console.log("Test completed");
  });

  it("adds", () => {
    calculator.add(5);
    calculator.add(5);
    expect(calculator.getResult()).toBe(10);
  });

  it("subtracts", () => {
    calculator.add(10);
    calculator.subtract(1);
    expect(calculator.getResult()).toBe(9);
  });

  afterAll(() => {
    console.log("Calculator tests finished");
  });
});

describe("toEqual()", () => {
  it("compares objects", () => {
    const result = {
      operation: "addition",
      value: addition(2, 3),
    };

    expect(result).toEqual({
      operation: "addition",
      value: 5,
    });
  });

  it("compares arrays", () => {
    const results = [addition(2, 3), subtraction(5, 2), multiplication(3, 4)];

    expect(results).toEqual([5, 3, 12]);
  });
});

describe("toBeTruthy()", () => {
  it("addition returns a truthy value", () => {
    expect(addition(2, 3)).toBeTruthy();
  });

  it("calculator result is truthy after adding", () => {
    calculator.add(10);
    expect(calculator.getResult()).toBeTruthy();
  });
});

describe(".not", () => {
  it("checks that addition is not incorrect", () => {
    expect(addition(2, 3)).not.toBe(10);
  });
  it("calculator result shouldn't be 20", () => {
    calculator.add(5);
    calculator.add(5);
    expect(calculator.getResult()).not.toBe(20);
  });
});

describe("toBeFalsy()", () => {
  it("multiplication by zero returns falsy", () => {
    expect(multiplication(10, 0)).toBeFalsy();
  });
  it("calculator starts with zero", () => {
    const calc = new Calculator();
    expect(calc.getResult()).toBeFalsy();
  });
});

describe("toBeNull()", () => {
  it("returns null", () => {
    expect(getValue()).toBeNull();
  });
});

describe("toBeUndefined", () => {
  it("returns undefined", () => {
    const result = getUndefinedValue();
    expect(result).toBeUndefined();
  });
});

const result = {
  operation: "addition",
  value: addition(2, 3),
};

const missing = result.description;
expect(missing).toBeUndefined();

describe("Calculator.divide()", () => {
  let calculator: Calculator;
  beforeEach(() => {
    calculator = new Calculator();
  });

  it("throws an error when dividing by zero", () => {
    expect(() => calculator.divide(0));
  });

  it("throws an error", () => {
    expect(() => calculator.divide(0)).toThrow();
  });

  it("throws the correct error message", () => {
    expect(() => calculator.divide(0)).toThrow("Cannot divide by zero");
  });

  it("throws an error object", () => {
    expect(() => calculator.divide(0)).toThrow(Error);
  });
});

describe("exercise", () => {
  let calculator: Calculator;
  beforeEach(() => {
    calculator = new Calculator();
  });
  it("divides correctly", () => {
    calculator.add(20);
    calculator.divide(4);

    expect(calculator.getResult()).toBe(5);
  });
});

describe("toContain", () => {
  it("Checks if an array contains a value", () => {
    const numbers = getNumbers();
    expect(numbers).toContain(3);
  });

  it("checks if a string contains a word", () => {
    const message = getMessage();
    expect(message).toContain("Vitest");
  });

  it("doesn't contain a value", () => {
    expect(getNumbers()).not.toContain(10);
  });

  it("doesn't contain a word", () => {
    expect(getMessage()).not.toContain("Jest");
  });
});

describe("getSubjects()", () => {
    it("contains Science", () => {
        const subject = getSubjects();
        expect(subject).toContain("Science");
    });

    // it("doesn't contain Science", () => {
    //     expect(getSubjects()).not.toContain("Science");
    // });

    it("doesn't contain Geography", () => {
        expect(getSubjects()).not.toContain("Geography");
    });
});

describe("toHaveLength()", () => {
    it("checks array length", () => {
        const subjects = getSubjects();
        expect(subjects).toHaveLength(4);
    });
});

describe("toMatchObject()", () => {
    it("matches only selected properties", () => {
        const student = getStudent();
        expect(student).toMatchObject({
            name: "Rahul",
            age: 22,
        });
    });

    it("matches name and city", () => {
        const student = getStudent();
        expect(student).toMatchObject({
            name: "Rahul",
            city: "Delhi"
        });
    });

    it("matches course", () => {
        const student = getStudent();
        expect(student).toMatchObject({
            course: "Computer Science"
        });
    });

    it("matches age", () => {
        const student = getStudent();
        expect(student).toMatchObject({
            age: 22
        });
    });
});

describe("toHaveProperty()", () => {
    it("Checks if property exists", () => {
        const student = getStudent();
        expect(student).toHaveProperty("name");
    });

    it("Checks property value", () => {
        const student = getStudent();
        expect(student).toHaveProperty("name", "Rahul");
    });
});

describe("Nested Properties", () => {
    it("checks nested property", () => {
        const employee = getEmployee();
        expect(employee).toHaveProperty(
            "address.city",
            "London"
        );
    });

    it("Check that the object has the property id", () => {
        const employee = getEmployee();
        expect(employee).toHaveProperty("id");
    });

    it("Check that name is Alice", () => {
        const employee = getEmployee();
        expect(employee).toHaveProperty("name", "Alice");
    });
});

describe("toBeGreaterThan()", () => {
  it("checks if score is greater than 50", () => {
    expect(getScore()).toBeGreaterThan(50);
  });

  it("checks if age is greater than 18", () => {
    expect(getAge()).toBeGreaterThan(18);
  });

  it("checks if item count is greater than 5", () => {
    expect(getItemsCount()).toBeGreaterThan(5);
  });

  it("test that checks the salary is greater than 30000", () => {
    expect(getSalary()).toBeGreaterThan(30000);
  });

  it("test that checks the downloads are greater than 1000", () => {
    expect(getDownloads()).toBeGreaterThan(1000);
  });
});

describe("toBeGreaterThanOrEqual()", () => {
  it("checks that passing marks are at least 40", () => {
    expect(getPassingMarks()).toBeGreaterThanOrEqual(40);
  });

  it("checks that minimum age is at least 18", () => {
    expect(getMinimumAge()).toBeGreaterThanOrEqual(18);
  });

  it("checks that wallet balance is at least 1000", () => {
    expect(getWalletBalance()).toBeGreaterThanOrEqual(1000);
  });

  it("test that the attendance percentage is at least 75", () => {
    expect(getAttendancePercentage()).toBeGreaterThanOrEqual(75);
  });

  it("test that the required experience is at least 2 years", () => {
    expect(getRequiredExperience()).toBeGreaterThanOrEqual(2);
  });
});

describe("toBeLessThan()", () => {
  it("returns a temperature below 40", () => {
    expect(getTemperature()).toBeLessThan(40);
  });

  it("returns a price below 1000", () => {
    expect(getPrice()).toBeLessThan(1000);
  });

  it("returns failed tests less than 5", () => {
    expect(getFailedTests()).toBeLessThan(5);
  });

  it("Verify the file size is less than 10 MB", () => {
    expect(getFileSize()).toBeLessThan(10);
  });

  it("Verify the pending tasks are less than 5", () => {
    expect(getPendingTasks()).toBeLessThan(5);
  });
});

describe("toBeLessThanOrEqual()", () => {
  it("returns a battery percentage of at most 20", () => {
    expect(getBatteryPercentage()).toBeLessThanOrEqual(20);
  });

  it("returns maximum retries of at most 3", () => {
    expect(getMaximumRetries()).toBeLessThanOrEqual(3);
  });

  it("returns a discount percentage of at most 15", () => {
    expect(getDiscountPercentage()).toBeLessThanOrEqual(15);
  });

  it("Cart items should be at most 10", () => {
    expect(getCartItems()).toBeLessThanOrEqual(10);
  });

  it("Warning count should be at most 5", () => {
    expect(getWarningsCount()).toBeLessThanOrEqual(5);
  });
});

describe("toBeCloseTo()", () => {
  it("returns a total price close to 0.3", () => {
    expect(getTotalPrice()).toBeCloseTo(0.3);
  });

  it("returns pi close to 3.14", () => {
    expect(getCircleValue()).toBeCloseTo(3.14);
  });

  it("returns a discounted price close to 100", () => {
    expect(getDiscountedPrice()).toBeCloseTo(100);
  });

  it("Verify the tax amount is close to 20 (use 2 decimal places)", () => {
    expect(getTaxAmount()).toBeCloseTo(20);
  });

  it("Verify the average rating is close to 4.5 (use 2 decimal places)", () => {
    expect(getAverageRating()).toBeCloseTo(4.5);
  });
});

describe("toMatch()", () => {
  it("contains example.com in the email", () => {
    expect(getEmail()).toMatch("example.com");
  });

  it("contains rahul in the username", () => {
    expect(getUsername()).toMatch("rahul");
  });

  it("contains Vitest in the welcome message", () => {
    expect(getWelcomeMessage()).toMatch("Vitest");
  });

  it("Check that the website contains google", () => {
    expect(getWebsite()).toMatch("google");
  });

  it("Check that the password contains Admin", () => {
    expect(getPassword()).toMatch("Admin");
  });

  it("Check that the password contains at least one digit /\d/", () => {
    expect(getPassword()).toMatch(/\d/);
  });

  it("Check that the website starts with https", () => {
    expect(getWebsite()).toMatch(/^https/);
  });
});

describe("Regex - Ends with ($)", () => {
  it("checks that email ends with .com", () => {
    expect(getCompanyEmail()).toMatch(/\.com/);
  });

  it("checks that document ends with .pdf", () => {
    expect(getDocumentName()).toMatch(/\.pdf$/);
  });

  it("Check that the image name ends with .png", () => {
    expect(getImageName()).toMatch(/\.png$/);
  });

  it("Check that the secure website starts with https", () => {
    expect(getSecureWebsite()).toMatch(/^https/);
  });

  it("Check that the secure website ends with .com", () => {
    expect(getSecureWebsite()).toMatch(/\.com$/);
  });

  // it("test that checks the website starts with http", () => {
  //   expect(getSecureWebsite()).toMatch(/^http/);
  // });
});

describe("Regex - [A-Z]", () => {
  it("admin name contains an uppercase letter", () => {
    expect(getAdminName()).toMatch(/[A-Z]/);
  });

  it("product code starts with an uppercase letter", () => {
    expect(getProductCode()).toMatch(/[A-Z]/);
  });

  it("city contains lowercase letters", () => {
    expect(getCity()).toMatch(/[a-z]/);
  });

  it("employee id starts with lowercase letters", () => {
    expect(getEmployeeId()).toMatch(/^[a-z]/);
  });
});

describe("Regex - [0-9]", () => {
  it("order number contains digits", () => {
    expect(getOrderNumber()).toMatch(/[0-9]/);
  });

  it("OTP contains only digits", () => {
    expect(getOtp()).toMatch(/[0-9]/);
  });
});

describe("Regex Exercise", () => {
  it("tests that the department contains an uppercase letter", () => {
    expect(getDepartment()).toMatch(/[A-Z]/);
  });

  it("tests that the username contains a lowercase letter", () => {
    expect(getUsernameRegex()).toMatch(/[a-z]/);
  });

  it("tests that the invoice number contains a digit", () => {
    expect(getInvoiceNumber()).toMatch(/[0-9]/);
  });

  it("tests that the invoice number starts with an uppercase letter", () => {
    expect(getInvoiceNumber()).toMatch(/^[A-Z]/);
  });

  it("tests that the username starts with a lowercase letter", () => {
    expect(getUsernameRegex()).toMatch(/^[a-z]/);
  });
});

describe("test.each()", () => {
  test.each([
    [1,2,3],
    [5,5,10],
    [7,7,14],
    [5,3,8],
    [2,3,5]
  ])("addition(%i, %i) returns %i", (a,b,expected) => {
    expect(addition(a,b)).toBe(expected);    
  });
});

describe("test.each()", () => {
  test.each([
    [2,2,4],
    [4,2,8],
    [1,1,1],
    [2,5,10],
    [3,5,15]
  ])("multiplication(%i, %i) returns %i", (a,b,expected) => {
    expect(multiplication(a,b)).toBe(expected);
  });
});

describe("vi.fn()", () => {
  it("calls the callback once when processing an order", () => {
    // Arrange
    const mockCallback = vi.fn();

    // Act
    processOrder(101, mockCallback);

    // Assert
    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
});
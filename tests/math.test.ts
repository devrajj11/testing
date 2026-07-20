import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  beforeAll,
  afterAll,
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
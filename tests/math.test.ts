import {describe, it, expect, beforeEach, afterEach, beforeAll, afterAll} from "vitest";
import {addition, subtraction, multiplication, Calculator, getValue} from "../src/math";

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
    const result = addition(a,b);

    // Assert
    expect(result).toBe(5);
});

describe("multiply", () => {
    it("multiply two numbers", () => {
        expect(multiplication(5,3)).toBe(15)
    });

    it("multiply with zero", () => {
        expect(multiplication(5,0)).toBe(0);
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
    const result = multiplication(a,b);

    // Assert
    expect(result).toBe(35);
})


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
    })
    
    it("adds", () => {
        calculator.add(5);
        calculator.add(5);
        expect(calculator.getResult()).toBe(10);
    });

    it("subtracts", () => {
        calculator.add(10)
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
            value: addition(2,3),
        };

        expect(result).toEqual({
            operation: "addition",
            value: 5,
        });
    });

    it("compares arrays", () => {
        const results = [
            addition(2,3),
            subtraction(5,2),
            multiplication(3,4),
        ];

        expect(results).toEqual([5,3,12])
    })
});

describe("toBeTruthy()", () => {
    it("addition returns a truthy value", () => {
        expect(addition(2,3)).toBeTruthy();
    });

    it("calculator result is truthy after adding", () => {
        calculator.add(10);
        expect(calculator.getResult()).toBeTruthy();
    });
});

describe(".not", () => {
    it("checks that addition is not incorrect", () => {
        expect(addition(2,3)).not.toBe(10);
    });
    it("calculator result shouldn't be 20", () => {
        calculator.add(5);
        calculator.add(5);
        expect(calculator.getResult()).not.toBe(20);
    });
});

describe("toBeFalsy()", () => {
    it("multiplication by zero returns falsy", () => {
        expect(multiplication(10,0)).toBeFalsy();
    });
    it("calculator starts with zero", () => {
        const calc = new Calculator();
        expect(calc.getResult()).toBeFalsy();
    });
});

describe("toBeNull()", () => {
    it("returns null", () => {
        expect(getValue()).toBeNull();
    })
})
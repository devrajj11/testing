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
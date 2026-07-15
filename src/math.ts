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
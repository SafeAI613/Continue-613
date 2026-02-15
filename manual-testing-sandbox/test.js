class Calculator {
  constructor() {
    this.result = 0;
  }

  print() {
    console.log("Tjhis is a calc");
    console.log();
  }

  add(number) {
    this.result += number;
    return this;
  }
  subtract(number) {
    return this;
  }

  multiply(number) {}

  divide(number) {
    if (number === 0) {
      throw new Error("Cannot divide by zero");
    }
    this.result /= number;
    return this;
  }

  getResult() {
    return this.result;
  }

  reset() {
    this.result = 0;
    return this;
  }

  printCalcCompany() {
    console.log();
  }
}

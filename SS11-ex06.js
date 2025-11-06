let a=Number(prompt(`Insert Number A`));

let b=Number(prompt(`Insert Number B`))

const operator = prompt(`Enter the calcualation ( + - x /)`)

let Result

switch (operator) {
    case '+':
        Result = a + b;
        break;

    case '-':
        Result = a - b;
        break;

    case 'x':
        Result = a * b;
        break;

    case '/':
        Result = a / b;
        break;
    
    default:
        Result = `Unknown Calculation`
}

console.log('Result of ${a} ${operator} ${b} is : ${Result} ')

alert(`Result: ${Result}`)
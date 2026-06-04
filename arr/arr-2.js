const numbers = [10, 20, 30, 40, 50];

function average(numbers) {
    let result = 0;
    for (let i of numbers) {
        result += i
    }
    return result / numbers.length
}

const result = average(numbers);
console.log(result)


const numbers = [10, 20, 30, 40, 50];

function average(numbers) {
    return numbers.reduce((sum, num) => sum += num, 0) / numbers.length
}

const result = average(numbers);
console.log(result)


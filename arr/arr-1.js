const numbers = [1, 2, 3, 4, 5];
function sum(numbers) {
    let result = 0;
    for (let i of numbers) {
        result += i
    }
    return result
}
console.log(sum(numbers))
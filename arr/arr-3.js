// Вход:
const arr = [1, 2, 3, 2, 4, 2];
const value = 2;

function removeAll(arr, value) {
    let result = [];
    for (let i of arr) {
        if (i !== value) {
            result.push(i)
        }
    }
    return result
}
console.log(removeAll(arr, value))
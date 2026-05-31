// Вход:
const arr = [1, 2, 3, 2, 4, 2];
const value = 2;

function removeAll(arr, value) {
    return arr.filter((num) => num != value)
}
console.log(removeAll(arr, value))
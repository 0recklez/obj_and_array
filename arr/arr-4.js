// Вход:
const arr = [1, 2, 3, 2, 4, 1, 5, 3];

// Вызов:
function unique(arr) {
    return Array.from(new Set(arr))
}
console.log(unique(arr))
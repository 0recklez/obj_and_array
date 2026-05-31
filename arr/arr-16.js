// Вход:
const arr = [1, 2, 3, 4, 5, 6];

// Вызов:
function shuffle(arr) {
    let result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

console.log(shuffle(arr))
console.log('------------------')
console.log(arr)
const expected = [3, 1, 5, 2, 6, 4]; // пример
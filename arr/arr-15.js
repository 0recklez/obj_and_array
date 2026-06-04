// Вход:
const a = [1, 2, 3, 4, 5];
const b = [3, 4, 5, 6, 7];

// Вызов:
function difference(a, b) {
    let result = []
    const setB = new Set(b);
    for (let i = 0; i < a.length; i++) {
        if (!setB.has(a[i])) {
            result.push(a[i])
        }
    }
    return a.filter(num => !setB.has(num))
}

console.log(difference(a, b))
// Ожидаемый результат:
const expected = [1, 2];
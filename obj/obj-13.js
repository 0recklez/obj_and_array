// Вход:
const obj = {
    a: [1, 2],
    b: [3, 4],
    c: [5],
    d: 11,
    e: [6, 7]
};

// Вызов:
function flattenValues(obj) {
    let result = [];
    for (const [key, value] of Object.entries(obj)) {
        if (Array.isArray(value)) {
            result.push(...value);
        }
    }

    return result
}

console.log(flattenValues(obj))

// Ожидаемый результат:
const expected = [1, 2, 3, 4, 5, 6, 7];
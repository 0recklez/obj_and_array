// Вход:
const obj = {
    a: 5,
    b: 15,
    c: 8,
    d: 20
};

// Вызов:
function filterGreaterThan10(obj, n) {
    let result = {};
    for (const [key, value] of Object.entries(obj)) {
        if (value > n) {
            result[key] = value;
        }
    }
    return result
}

console.log(filterGreaterThan10(obj, 10))

// Ожидаемый результат:
const expected = {
    b: 15,
    d: 20
};
// Вход:
const obj = { a: 'x', b: 'y', c: 'z' };

// Вызов:
function invertObject(obj) {
    let result = {};
    for (const [key, value] of Object.entries(obj)) {
        result[value] = key;
    }
    return result
}

console.log (invertObject(obj))

// Ожидаемый результат:
const expected = { x: 'a', y: 'b', z: 'c' };
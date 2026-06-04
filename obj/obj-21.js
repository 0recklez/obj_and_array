// Вход:
const obj1 = { a: 2, b: 3, c: 4 };
const obj2 = { b: 5, c: 1, d: 7 };

// Вызов:
function sumMatchingKeys(obj1, obj2) {
    let result = structuredClone(obj1)
    for (const [key, value] of Object.entries(obj2)) {
        if (result[key]) {
            result[key] += value
        }
        else {
            result[key] = value
        }
    }
    return result
}

console.log(sumMatchingKeys(obj1, obj2))

// Ожидаемый результат:
const expected = { a: 2, b: 8, c: 5, d: 7 };
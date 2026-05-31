// Вход:
const obj = {
    a: 1,
    b: 2,
    c: 3,
    d: 4
};

function toEntriesArray(obj) {
    let result = [];
    for (const [key, value] of Object.entries(obj)) {
        result.push({key: key, value: value})
    }
    return result
}
console.log(toEntriesArray(obj))

// Ожидаемый результат:
const expected = [
    { key: "a", value: 1 },
    { key: "b", value: 2 },
    { key: "c", value: 3 },
    { key: "d", value: 4 }
];
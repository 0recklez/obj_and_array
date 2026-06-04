// Вход:
const before = { name: 'Дима', age: 25, city: 'Москва', role: 'user'  };
const after  = { name: 'Дима', age: 26, city: 'Питер',  role: 'user'  };

// Вызов:
function objectDiff(before, after) {
    let result = {}
    for (const [key, value] of Object.entries(after)) {
        if (before[key] !== after[key]) {
            result[key] = value
        }
    }
    return result
}

console.log(objectDiff(before, after))

// Ожидаемый результат:
const expected = { age: 26, city: 'Питер' };
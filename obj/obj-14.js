// Вход:
const user = { id: 1, name: 'Аня', email: 'a@b.ru', password: 'secret', age: 25 };
const keys = ['name', 'email'];

// Вызов:
function pick(user, keys) {
    let result = {};
    for (const [key, value] of Object.entries(user)) {
        if (keys.includes(key)) {
            result[key] = value
        }
    }
    return result
}

console.log(pick(user, keys))

// Ожидаемый результат:
const expected = { name: 'Аня', email: 'a@b.ru' };
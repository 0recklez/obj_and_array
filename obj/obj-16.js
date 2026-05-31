// Вход:
const user = { id: 1, name: 'Боря', email: 'b@b.ru', password: 'qwerty' };
const keys = ['password', 'id'];

// Вызов:
function omit(user, keys) {
    let result = {};
    for (const [key, value] of Object.entries(user)) {
        if (!keys.includes(key)) {
            result[key] = value
        }
    }
    return result
}

console.log(omit(user, keys))

// Ожидаемый результат:
const expected = { name: 'Боря', email: 'b@b.ru' };
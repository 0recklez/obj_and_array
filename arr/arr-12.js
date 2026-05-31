// Вход:
const fruits = ['яблоко', 'банан', 'вишня', 'манго'];
const value = 'банан';

// Вызов:
function contains(fruits, value) {
    return fruits.includes(value)
}

console.log(contains(fruits, value))
// Ожидаемый результат:
const expected = true;
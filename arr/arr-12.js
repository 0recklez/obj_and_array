// Вход:
const fruits = ['яблоко', 'банан', 'вишня', 'манго'];
const value = 'банан';

// Вызов:
function contains(fruits, value) {
    for (let i = 0; i < fruits.length; i++) {
        if (fruits[i] === value) {
            return true;
        }
    }
    return false;
}

console.log(contains(fruits, value))
// Ожидаемый результат:
const expected = true;
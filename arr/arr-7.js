// Вход:
const arr = [0, 'привет', false, 42, '', null, 'мир', undefined, NaN, 7];

// Вызов:
function compact(arr) {
    return arr.filter((element) => element)
}

console.log(compact(arr))
// Вход:
const arr = [0, 'привет', false, 42, '', null, 'мир', undefined, NaN, 7];

// Вызов:
function compact(arr) {
    let result = [];
    for (let i of arr) {
        if (i) {
            result.push(i)
        }
    }
    return result
}

console.log(compact(arr))
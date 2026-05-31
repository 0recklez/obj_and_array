// Вход:
const names  = ['Аня', 'Боря', 'Вася'];
const scores = [95, 80, 72];

// Вызов:
function zip(names, scores) {
    let result = [];
    for (let i = 0; i < names.length; i++) {
        result.push([names[i], scores[i]])
    }
    return result
}

console.log(zip(names, scores))
// Ожидаемый результат:
const expected = [['Аня', 95], ['Боря', 80], ['Вася', 72]];
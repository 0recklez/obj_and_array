const pairs = [['name', 'Оля'], ['age', 24], ['city', 'Самара']];

// Вызов:
function pairsToObject(pairs) {
    let result = {};
    pairs.forEach(element => {
        result[element[0]] = element[1]
    });
    return result
}

console.log(pairsToObject(pairs))
// Ожидаемый результат:

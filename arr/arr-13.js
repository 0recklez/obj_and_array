const arr = ['кот', 'пёс', 'кот', 'птица', 'кот', 'пёс'];
const value = 'кот';

// Вызов:
function countOccurrences(arr, value) {
    return arr.filter(el => el == value).length;
}

console.log(countOccurrences(arr, value))
// Ожидаемый результат:
const expected = 3;
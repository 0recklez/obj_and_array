const arr = ['кот', 'пёс', 'кот', 'птица', 'кот', 'пёс'];
const value = 'кот';

// Вызов:
function countOccurrences(arr, value) {
    let result = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            result +=1
        }
    }
    return result
}

console.log(countOccurrences(arr, value))
// Ожидаемый результат:
const expected = 3;
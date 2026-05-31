// Вход:
const arr = [1, 1, 2, 3, 3, 3, 4, 4, 1, 1];

// Вызов:
function groupConsecutive(arr) {
    let result = []
    let subArray = []
    for (let i = 0; i < arr.length; i++) {
        subArray.push(arr[i])
        if (arr[i] !== arr[i + 1]) {
            result.push(subArray)
            subArray = [];
        }
    }
    return result
}

console.log(groupConsecutive(arr))

// Ожидаемый результат:
const expected = [[1, 1], [2], [3, 3, 3], [4, 4], [1, 1]];
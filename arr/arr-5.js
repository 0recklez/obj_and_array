// Вход:
const arr = [1, 2, 3, 4, 5, 6, 7];
const size = 3;

// Вызов:
function chunk(arr, size) {
    let count = 0;
    let subarrays = []
    let result = []
    for (let i = 0; i < arr.length; i++) {
        count++;
        subarrays.push(arr[i])
        if (count == size) {
            result.push(subarrays)
            count = 0;
            subarrays = []
        }
    }

    if (arr.length % size != 0) {
        result.push(subarrays)
    }
    return result
}

// Ожидаемый результат:
console.log(chunk(arr, size))
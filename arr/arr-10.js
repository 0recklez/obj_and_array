// Вход:
const arr = [1, 2, 3, 4, 5];
const n = 2;

// Вызов:
function rotate(arr, n) {
    let prefix = [];
    let konec = []
    if (n > 0) {
        for (let i = 0; i < arr.length; i++) {
            i < arr.length - n ? prefix.push(arr[i]) : konec.push(arr[i])
        }
        return [...konec, ...prefix]
    }
    else {
        n = Math.abs(n)
        for (let i = 0; i < arr.length; i++) {
            i >= n ? prefix.push(arr[i]) : konec.push(arr[i])
        }
        return [...prefix, ...konec]
    }
}

console.log(rotate(arr, n))
const expected = [4, 5, 1, 2, 3];
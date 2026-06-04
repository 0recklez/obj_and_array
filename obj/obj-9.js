// Вход:
const list = [
    { id: 1, category: "A" },
    { id: 2, category: "B" },
    { id: 3, category: "A" },
    { id: 4, category: "A" }
];

function countByCategory(arr) {
    let result = {}
    arr.forEach(element => {
        if (result[element.category] !== undefined) {
            result[element.category] += 1
        }
        else {
            result[element.category] = 1
        }
    });
    return result
}

// Ожидаемый результат:
console.log(countByCategory(list))
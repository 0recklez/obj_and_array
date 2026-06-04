// Вход:
const obj = {
    name: "Alex",
    age: 25
};

function upperCaseKeys(obj) {
    let result = {}
    for (let [key, value] of Object.entries(obj)) {
        result[key.toUpperCase()] = value
    }
    return result

}

// Вызов:
console.log(upperCaseKeys(obj))


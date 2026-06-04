// Вход:
const apiResponse = { usr_name: 'Катя', usr_age: 30, usr_city: 'Казань' };
const keyMap = { usr_name: 'name', usr_age: 'age', usr_city: 'city' };

// Вызов:
function renameKeys(apiResponse, keyMap) {
    let result = {}
    for (const [key, value] of Object.entries(apiResponse)) {
        result[keyMap[key]] = value
    }
    return result
}

console.log(renameKeys(apiResponse, keyMap))


// Ожидаемый результат:
const expected = { name: 'Катя', age: 30, city: 'Казань' };
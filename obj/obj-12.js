// Вход:
const params = { search: 'ноутбук', page: 2, sort: 'price', order: 'asc' };

// Вызов:
function objectToQueryString(params) {
    let result = '';
    for (const [key, value] of Object.entries(params)) {
        result += `${key}=${value}&`
    }
    return result
}

console.log(objectToQueryString(params))
// Ожидаемый результат:
const expected = 'search=ноутбук&page=2&sort=price&order=asc';
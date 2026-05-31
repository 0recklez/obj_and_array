// Вход:
const query = 'search=ноутбук&page=2&sort=price&order=asc';

// Вызов:
function queryStringToObject(query) {
    let result = {}
    let querySplit = query.split('&')
    querySplit.forEach(element => {
        const [key, value] = element.split('=')
        result[key] = value
    });
    return result
}
console.log(queryStringToObject(query))

// Ожидаемый результат:
const expected = { search: 'ноутбук', page: '2', sort: 'price', order: 'asc' };
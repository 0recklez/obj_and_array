// Вход:
const prices = { apple: 100, banana: 50, cherry: 200 };
const transform = (price) => price * 0.9;

// Вызов:
function mapValues(prices, transform) {
    let result = {};
    for (const [key, value] of Object.entries(prices)) {
        result[key] = transform(value)
    }
    return result
}

console.log(mapValues(prices, transform))
// Ожидаемый результат:
const expected = { apple: 90, banana: 45, cherry: 180 };
const prices = {
    apple: 100,
    banana: 50,
    orange: 80,
    mango: 120
};

function increasePrices(prices, num) {
    let result = {};
    for (const [key, value] of Object.entries(prices)) {
        result[key] = value * (1 + num / 100);
    }
    return result
}

const result = increasePrices(prices, 20);
console.log(result)

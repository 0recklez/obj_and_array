// Вход:
const votes = { Аня: 34, Боря: 71, Вася: 55, Галя: 68 };

// Вызов:
function maxValueKey(votes) {
    let max = -Infinity;
    for (const [key, value] of Object.entries(votes)) {
        if (value > max) {
            max = value
        }
    }
    return Object.keys(votes).find(key => votes[key] === max)
}

// Ожидаемый результат: 
maxValueKey(votes)
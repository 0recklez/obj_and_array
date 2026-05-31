// Вход:
const users = [
    { id: 1, name: "A" },
    { id: 2, name: "B" },
    { id: 3, name: "C" }
];

function transform(users) {
    let result = {};
    users.forEach(element => {
        result[element.id] = element;
    });
    return result
}
// Вызов:

console.log(transform(users))
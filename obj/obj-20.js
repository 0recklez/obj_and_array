// Вход:
const list = [
    { id: 1, category: "A", name: "Item 1" },
    { id: 2, category: "B", name: "Item 2" },
    { id: 3, category: "A", name: "Item 3" },
    { id: 4, category: "C", name: "Item 4" },
    { id: 2, category: "B", name: "Item 5" },
];

// Вызов:
function groupByCategory(list) {
    return list.reduce((acc, el) => {
        if (!acc[el.category]) {
            acc[el.category] = [el]
        }
        else {
            acc[el.category].push(el)
        }
        return acc
    }, {})
}

console.log(groupByCategory(list))

// Ожидаемый результат:
const expected = {
    A: [
        { id: 1, category: "A", name: "Item 1" },
        { id: 3, category: "A", name: "Item 3" }
    ],
    B: [
        { id: 2, category: "B", name: "Item 2" },
        { id: 2, category: "B", name: "Item 5" }
    ],
    C: [
        { id: 4, category: "C", name: "Item 4" }
    ]
};
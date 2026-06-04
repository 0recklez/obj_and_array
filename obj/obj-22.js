// Вход:
const obj = {
    user: {
        profile: {
            name: "Alex",
            contacts: {
                email: "alex@mail.com"
            }
        }
    },
    settings: {
        theme: "dark"
    }
};

// Вызов:
function flatten(obj, text = '', result = {}) {

    for (const [key, value] of Object.entries(obj)) {
        const newText = text ? `${text}.${key}` : key
        if (typeof value == "object") {
            flatten(value, newText, result)
        }
        else {
            result[text] = value
        }
    }
    return result
}

console.log(flatten(obj))
// Ожидаемый результат:
const expected = {
    "user.profile.name": "Alex",
    "user.profile.contacts.email": "alex@mail.com",
    "settings.theme": "dark"
};
const obj = {
    a: 1,
    b: null,
    c: undefined,
    d: 2,
    e: 0,
    f: false
};

function removeEmpty(obj) {
    let result = {}
    for (const [key, value] of Object.entries(obj)) {
        if (value != null) {
            result[key] = value
        }
    }
    return result
}

const result = removeEmpty(obj)
console.log(result)
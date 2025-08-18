export function validateData(data, requiredFields) {
    return requiredFields.every(field => data[field]);
}  
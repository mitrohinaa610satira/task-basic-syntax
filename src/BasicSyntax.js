function romanToInteger(roman) {
    // Словарь соответствия римских символов арабским числам
    const romanMap = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };

    let result = 0;

    // Проходим по строке слева направо
    for (let i = 0; i < roman.length; i++) {
        const current = romanMap[roman[i]];
        const next = romanMap[roman[i + 1]];

        // Если следующий символ больше текущего — вычитаем
        if (next && next > current) {
            result -= current;
        } else {
            result += current;
        }
    }

    return result;
}

// Экспортируем функцию для тестов
module.exports = { romanToInteger };
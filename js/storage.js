/* Хранение выбранных блюд в localStorage: только идентификаторы */
const ORDER_STORAGE_KEY = 'order';

const ORDER_CATEGORIES = ['soup', 'main_course', 'salad', 'beverage', 'dessert'];

window.getOrderIds = function () {
    const ids = {};

    ORDER_CATEGORIES.forEach(function (category) {
        ids[category] = null;
    });

    try {
        const stored = JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY) || '{}');

        ORDER_CATEGORIES.forEach(function (category) {
            if (stored[category]) {
                ids[category] = stored[category];
            }
        });
    } catch (error) {
        console.error(error);
    }

    return ids;
};

window.saveOrderIds = function (ids) {
    const stored = {};

    ORDER_CATEGORIES.forEach(function (category) {
        if (ids[category]) {
            stored[category] = ids[category];
        }
    });

    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(stored));
};

window.clearOrderIds = function () {
    localStorage.removeItem(ORDER_STORAGE_KEY);
};

/* Проверка состава заказа на соответствие одному из доступных комбо */
/* global ORDER_CATEGORIES */

/* Возвращает объект с выбранными блюдами по их идентификаторам */
window.getSelectedDishes = function (ids) {
    const dishes = {};

    ORDER_CATEGORIES.forEach(function (category) {
        dishes[category] = window.dishes.find(function (dish) {
            return dish.id === ids[category];
        }) || null;
    });

    return dishes;
};

/* Возвращает текст уведомления, если состав не совпадает ни с одним комбо */
window.getComboError = function (dishes) {
    const hasSoup = Boolean(dishes.soup);
    const hasMain = Boolean(dishes.main_course);
    const hasSalad = Boolean(dishes.salad);
    const hasDrink = Boolean(dishes.beverage);
    const hasDessert = Boolean(dishes.dessert);

    if (!hasSoup && !hasMain && !hasSalad && !hasDrink && !hasDessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    if (!hasDrink && (hasMain || (hasSoup && hasSalad))) {
        return 'Выберите напиток';
    }

    if (hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо/салат/стартер';
    }

    if (hasSalad && !hasSoup && !hasMain) {
        return 'Выберите суп или главное блюдо';
    }

    if (!hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо';
    }

    return null;
};

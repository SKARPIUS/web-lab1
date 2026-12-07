/* Отрисовка карточек блюд по данным, полученным из API */
function getDishImage(dish) {
    if (dish.image.indexOf('http') === 0 || dish.image.indexOf('images/') === 0) {
        return dish.image;
    }

    return 'images/menu/' + dish.image + '.jpg';
}

function createDishMarkup(dish) {
    return `
        <div class="dish" data-dish="${dish.keyword}">
            <img class="dish__image" src="${getDishImage(dish)}" alt="${dish.name}" width="900" height="900">
            <p class="dish__price">${dish.price}&#160;₽</p>
            <p class="dish__name">${dish.name}</p>
            <p class="dish__weight">${dish.count}</p>
            <button class="dish__button" type="button">Добавить</button>
        </div>
    `;
}

/* Функция доступна остальным скриптам страницы */
window.renderDishes = function () {
    document.querySelectorAll('[data-dishes]').forEach(function (container) {
        const category = container.dataset.dishes;

        const categoryDishes = window.dishes
            .filter(function (dish) {
                return dish.category === category;
            })
            .sort(function (first, second) {
                return first.name.localeCompare(second.name, 'ru');
            });

        container.innerHTML = '';

        categoryDishes.forEach(function (dish) {
            container.insertAdjacentHTML('beforeend', createDishMarkup(dish));
        });
    });
};

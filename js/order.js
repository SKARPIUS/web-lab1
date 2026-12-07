/* Выбор блюд, подсчёт стоимости заказа и скрытые поля формы */
const selectedDishes = {
    soup: null,
    main_course: null,
    salad: null,
    beverage: null,
    dessert: null
};

const emptyDishTexts = {
    soup: 'Блюдо не выбрано',
    main_course: 'Блюдо не выбрано',
    salad: 'Блюдо не выбрано',
    beverage: 'Напиток не выбран',
    dessert: 'Десерт не выбран'
};

const summaryElement = document.querySelector('.order-summary');
const emptyElement = summaryElement.querySelector('.order-summary__empty');
const totalElement = summaryElement.querySelector('[data-summary="total"]');
const totalPriceElement = summaryElement.querySelector('.order-summary__total-price');

/* Поиск блюда в массиве по data-атрибуту карточки */
function findDish(keyword) {
    return window.dishes.find(function (dish) {
        return dish.keyword === keyword;
    });
}

function getPriceText(price) {
    return price + '₽';
}

function renderOrder() {
    const chosenDishes = Object.keys(selectedDishes)
        .map(function (category) {
            return selectedDishes[category];
        })
        .filter(function (dish) {
            return dish !== null;
        });

    const hasDishes = chosenDishes.length > 0;
    let total = 0;

    emptyElement.hidden = hasDishes;

    Object.keys(selectedDishes).forEach(function (category) {
        const dish = selectedDishes[category];
        const item = summaryElement.querySelector('[data-summary="' + category + '"]');
        const dishElement = item.querySelector('.order-summary__dish');

        item.hidden = !hasDishes;

        if (dish) {
            total = total + dish.price;
            dishElement.textContent = dish.name + ' ' + getPriceText(dish.price);
        } else {
            dishElement.textContent = emptyDishTexts[category];
        }
    });

    totalElement.hidden = !hasDishes;
    totalPriceElement.textContent = getPriceText(total);

    document.querySelectorAll('.dish').forEach(function (card) {
        const dish = findDish(card.dataset.dish);
        const isSelected = Boolean(dish) && selectedDishes[dish.category] === dish;
        card.classList.toggle('dish--selected', isSelected);
    });

    document.querySelectorAll('.order-form input[type="hidden"]').forEach(function (input) {
        const dish = selectedDishes[input.name];
        input.value = dish ? dish.keyword : '';
    });
}

document.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) {
        return;
    }

    const button = event.target.closest('.dish__button');
    if (!button) {
        return;
    }

    const card = button.closest('.dish');
    const dish = findDish(card.dataset.dish);
    if (!dish) {
        return;
    }

    selectedDishes[dish.category] = dish;
    renderOrder();
});

/* Кнопка «Сбросить» очищает и выбранные блюда */
document.querySelector('.order-form').addEventListener('reset', function () {
    Object.keys(selectedDishes).forEach(function (category) {
        selectedDishes[category] = null;
    });
    renderOrder();
});

renderOrder();

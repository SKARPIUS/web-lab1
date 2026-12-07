/* Страница «Собрать ланч»: выбор блюд и панель перехода к оформлению */
/* global ORDER_CATEGORIES, getOrderIds, saveOrderIds, getSelectedDishes, getComboError, showNotification, loadDishes */
const orderPanel = document.querySelector('.order-panel');
const orderPanelTotal = document.querySelector('.order-panel__total');
const orderPanelLink = document.querySelector('.order-panel__link');

let selectedIds = getOrderIds();

/* Подсветка выбранных карточек */
function renderSelection() {
    document.querySelectorAll('[data-dishes] .dish').forEach(function (card) {
        const dish = window.dishes.find(function (item) {
            return String(item.id) === card.dataset.id;
        });

        const isSelected = Boolean(dish) && selectedIds[dish.category] === dish.id;

        card.classList.toggle('dish--selected', isSelected);
    });
}

/* Панель со стоимостью и ссылкой на оформление */
function renderPanel() {
    const dishes = getSelectedDishes(selectedIds);
    const chosen = ORDER_CATEGORIES
        .map(function (category) {
            return dishes[category];
        })
        .filter(Boolean);

    const total = chosen.reduce(function (sum, dish) {
        return sum + dish.price;
    }, 0);

    orderPanel.hidden = chosen.length === 0;
    orderPanelTotal.textContent = total + '₽';

    const errorText = getComboError(dishes);
    const isAvailable = errorText === null;

    orderPanelLink.classList.toggle('order-panel__link--disabled', !isAvailable);
}

function updateMenu() {
    renderSelection();
    renderPanel();
}

/* Добавление блюда в заказ */
document.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) {
        return;
    }

    const button = event.target.closest('[data-dishes] .dish__button');

    if (!button) {
        return;
    }

    const card = button.closest('.dish');
    const dish = window.dishes.find(function (item) {
        return String(item.id) === card.dataset.id;
    });

    if (!dish) {
        return;
    }

    selectedIds[dish.category] = dish.id;
    saveOrderIds(selectedIds);
    updateMenu();
});

/* Нельзя перейти к оформлению, пока состав не соответствует комбо */
orderPanelLink.addEventListener('click', function (event) {
    const errorText = getComboError(getSelectedDishes(selectedIds));

    if (errorText) {
        event.preventDefault();
        showNotification(errorText);
    }
});

/* Загружаем блюда и восстанавливаем заказ из localStorage */
loadDishes()
    .then(function () {
        window.renderDishes();
        selectedIds = getOrderIds();
        updateMenu();
    })
    .catch(function (error) {
        console.error(error);
    });

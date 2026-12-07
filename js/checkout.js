/* Страница «Оформить заказ» */
/* global ORDER_CATEGORIES, getOrderIds, saveOrderIds, clearOrderIds, getSelectedDishes, getComboError, showNotification, loadDishes, API_URL, API_KEY */
const orderCardsContainer = document.querySelector('#order-dishes');
const emptyOrderMessage = document.querySelector('.order-composition__empty');
const orderSummary = document.querySelector('.order-summary');
const orderTotal = orderSummary.querySelector('[data-summary="total"]');
const orderTotalPrice = orderSummary.querySelector('.order-summary__total-price');
const checkoutForm = document.querySelector('.order-form');
const checkoutSubmit = checkoutForm.querySelector('[type="submit"]');

let checkoutIds = getOrderIds();

const emptyCategoryTexts = {
    soup: 'Не выбран',
    main_course: 'Не выбрано',
    salad: 'Не выбран',
    beverage: 'Не выбран',
    dessert: 'Не выбран'
};

function getChosenDishes() {
    return ORDER_CATEGORIES
        .map(function (category) {
            return getSelectedDishes(checkoutIds)[category];
        })
        .filter(Boolean);
}

/* Карточки выбранных блюд в разделе «Состав заказа» */
function renderChosenCards() {
    const chosen = getChosenDishes();

    window.renderOrderCards(orderCardsContainer, chosen);
    emptyOrderMessage.hidden = chosen.length > 0;
}

/* Левая часть формы: состав заказа и стоимость */
function renderSummary() {
    const dishes = getSelectedDishes(checkoutIds);
    let total = 0;

    ORDER_CATEGORIES.forEach(function (category) {
        const item = orderSummary.querySelector('[data-summary="' + category + '"]');
        const dishElement = item.querySelector('.order-summary__dish');
        const dish = dishes[category];

        if (dish) {
            total = total + dish.price;
            dishElement.textContent = dish.name + ' ' + dish.price + '₽';
        } else {
            dishElement.textContent = emptyCategoryTexts[category];
        }
    });

    orderTotal.hidden = false;
    orderTotalPrice.textContent = total + '₽';
}

function renderCheckout() {
    renderChosenCards();
    renderSummary();
}

/* Удаление блюда из заказа */
document.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) {
        return;
    }

    const button = event.target.closest('#order-dishes .dish__button');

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

    checkoutIds[dish.category] = null;
    saveOrderIds(checkoutIds);
    renderCheckout();
});

/* Данные формы для отправки на сервер */
function buildOrderData() {
    const deliveryType = checkoutForm.querySelector('#delivery-by-time').checked ? 'by_time' : 'now';

    const data = {
        full_name: checkoutForm.querySelector('#client-name').value.trim(),
        email: checkoutForm.querySelector('#client-email').value.trim(),
        subscribe: checkoutForm.querySelector('#client-subscribe').checked ? 1 : 0,
        phone: checkoutForm.querySelector('#client-phone').value.trim(),
        delivery_address: checkoutForm.querySelector('#client-address').value.trim(),
        delivery_type: deliveryType,
        comment: checkoutForm.querySelector('#order-comment').value.trim(),
        drink_id: checkoutIds.beverage
    };

    const deliveryTime = checkoutForm.querySelector('#client-time').value;

    if (deliveryTime) {
        data.delivery_time = deliveryTime;
    }

    if (checkoutIds.soup) {
        data.soup_id = checkoutIds.soup;
    }

    if (checkoutIds.main_course) {
        data.main_course_id = checkoutIds.main_course;
    }

    if (checkoutIds.salad) {
        data.salad_id = checkoutIds.salad;
    }

    if (checkoutIds.dessert) {
        data.dessert_id = checkoutIds.dessert;
    }

    return data;
}

async function sendOrder(data) {
    const url = API_URL + '/labs/api/orders?api_key=' + encodeURIComponent(API_KEY);

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error('Сервер вернул ошибку: ' + response.status);
    }

    return response.json();
}

/* Проверка состава перед отправкой */
function checkCombo(event) {
    const errorText = getComboError(getSelectedDishes(checkoutIds));

    if (errorText) {
        event.preventDefault();
        showNotification(errorText);
    }

    return errorText === null;
}

checkoutForm.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!checkCombo(event)) {
        return;
    }

    if (!API_KEY) {
        showNotification('Не указан ключ доступа к API. Добавьте его в файл js/config.js');
        return;
    }

    sendOrder(buildOrderData())
        .then(function () {
            clearOrderIds();
            checkoutIds = getOrderIds();
            renderCheckout();
            checkoutForm.reset();
            showNotification('Заказ успешно оформлен');
        })
        .catch(function (error) {
            console.error(error);
            showNotification('Не удалось оформить заказ. Попробуйте ещё раз позже');
        });
});

/* Проверка состава до проверки обязательных полей браузером */
checkoutSubmit.addEventListener('click', function (event) {
    checkCombo(event);
});

/* Загружаем блюда и показываем сохранённый заказ */
loadDishes()
    .then(function () {
        checkoutIds = getOrderIds();
        renderCheckout();
    })
    .catch(function (error) {
        console.error(error);
    });

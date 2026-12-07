/* Страница «Заказы»: история, просмотр, редактирование и удаление заказов */
/* global API_URL, API_KEY, loadDishes, showNotification */

const ordersBody = document.getElementById('orders-body');
const ordersEmpty = document.querySelector('.orders-empty');

let orders = [];

const categoryLabels = {
    soup: 'Суп',
    main_course: 'Основное блюдо',
    salad: 'Салат/стартер',
    beverage: 'Напиток',
    dessert: 'Десерт'
};

const categoryIdFields = {
    soup: 'soup_id',
    main_course: 'main_course_id',
    salad: 'salad_id',
    beverage: 'drink_id',
    dessert: 'dessert_id'
};

const actionIcons = {
    view: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"/></svg>',
    edit: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/></svg>',
    remove: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/></svg>'
};

/* ---------- Данные заказа ---------- */

function getDishById(id) {
    return window.dishes.find(function (dish) {
        return dish.id === id;
    }) || null;
}

function getOrderDishes(order) {
    const result = [];

    Object.keys(categoryIdFields).forEach(function (category) {
        const dish = getDishById(order[categoryIdFields[category]]);

        if (dish) {
            result.push({ category: category, dish: dish });
        }
    });

    return result;
}

function getOrderNames(order) {
    return getOrderDishes(order)
        .map(function (item) {
            return item.dish.name;
        })
        .join(', ');
}

function getOrderTotal(order) {
    return getOrderDishes(order).reduce(function (sum, item) {
        return sum + item.dish.price;
    }, 0);
}

function formatDate(value) {
    const date = new Date(value);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return day + '.' + month + '.' + year + ' ' + hours + ':' + minutes;
}

function formatTime(value) {
    return String(value || '').slice(0, 5);
}

function getDeliveryText(order) {
    if (order.delivery_type === 'by_time' && order.delivery_time) {
        return formatTime(order.delivery_time);
    }

    return 'Как можно скорее (с 07:00 до 23:00)';
}

/* ---------- Работа с API ---------- */

function getApiUrl(path) {
    return API_URL + path + '?api_key=' + encodeURIComponent(API_KEY);
}

async function apiRequest(path, options) {
    const response = await fetch(getApiUrl(path), options || {});

    if (!response.ok) {
        throw new Error('Сервер вернул ошибку: ' + response.status);
    }

    return response.json();
}

async function refreshOrders() {
    if (!API_KEY) {
        throw new Error('Не указан ключ доступа к API');
    }

    const data = await apiRequest('/labs/api/orders');

    orders = data.slice().sort(function (first, second) {
        return new Date(second.created_at) - new Date(first.created_at);
    });

    renderOrders();
}

/* ---------- Таблица заказов ---------- */

function createActionButton(action, orderId, label) {
    const button = document.createElement('button');
    button.className = 'orders-table__action';
    button.type = 'button';
    button.dataset.action = action;
    button.dataset.id = orderId;
    button.setAttribute('aria-label', label);
    button.innerHTML = actionIcons[action];

    return button;
}

function renderOrders() {
    ordersBody.innerHTML = '';

    orders.forEach(function (order, index) {
        const row = document.createElement('tr');

        const numberCell = document.createElement('td');
        numberCell.textContent = index + 1;

        const dateCell = document.createElement('td');
        dateCell.textContent = formatDate(order.created_at);

        const contentCell = document.createElement('td');
        contentCell.textContent = getOrderNames(order);

        const costCell = document.createElement('td');
        costCell.textContent = getOrderTotal(order) + '₽';

        const timeCell = document.createElement('td');
        timeCell.textContent = getDeliveryText(order);

        const actionsCell = document.createElement('td');
        actionsCell.className = 'orders-table__actions-cell';
        actionsCell.append(
            createActionButton('view', order.id, 'Посмотреть заказ'),
            createActionButton('edit', order.id, 'Редактировать заказ'),
            createActionButton('remove', order.id, 'Удалить заказ')
        );

        row.append(numberCell, dateCell, contentCell, costCell, timeCell, actionsCell);
        ordersBody.append(row);
    });

    ordersEmpty.hidden = orders.length > 0;
}

/* ---------- Модальные окна ---------- */

function openModal(title) {
    const modal = document.createElement('div');
    modal.className = 'modal';

    const windowElement = document.createElement('div');
    windowElement.className = 'modal__window';

    const header = document.createElement('div');
    header.className = 'modal__header';

    const titleElement = document.createElement('h2');
    titleElement.className = 'modal__title';
    titleElement.textContent = title;

    const closeButton = document.createElement('button');
    closeButton.className = 'modal__close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Закрыть');
    closeButton.textContent = '×';
    closeButton.addEventListener('click', function () {
        modal.remove();
    });

    header.append(titleElement, closeButton);

    const body = document.createElement('div');
    body.className = 'modal__body';

    const footer = document.createElement('div');
    footer.className = 'modal__footer';

    windowElement.append(header, body, footer);
    modal.append(windowElement);
    document.body.append(modal);

    return { modal: modal, body: body, footer: footer };
}

function addRow(container, label, value) {
    const row = document.createElement('div');
    row.className = 'modal__row';

    const labelElement = document.createElement('p');
    labelElement.className = 'modal__label';
    labelElement.textContent = label;

    const valueElement = document.createElement('p');
    valueElement.className = 'modal__value';
    valueElement.textContent = value;

    row.append(labelElement, valueElement);
    container.append(row);
}

function addSection(container, text) {
    const section = document.createElement('p');
    section.className = 'modal__section';
    section.textContent = text;
    container.append(section);
}

/* Строка с полем ввода в правой колонке */
function addControlRow(container, label, control) {
    const row = document.createElement('div');
    row.className = 'modal__row';

    const labelElement = document.createElement('p');
    labelElement.className = 'modal__label';
    labelElement.textContent = label;

    row.append(labelElement, control);
    container.append(row);
}

function addOrderContent(container, order) {
    addSection(container, 'Состав заказа');

    getOrderDishes(order).forEach(function (item) {
        addRow(container, categoryLabels[item.category], item.dish.name + ' (' + item.dish.price + '₽)');
    });

    const total = document.createElement('p');
    total.className = 'modal__total';
    total.textContent = 'Стоимость: ' + getOrderTotal(order) + '₽';
    container.append(total);
}

function createButton(text, modifier, onClick) {
    const button = document.createElement('button');
    button.className = 'modal__button' + (modifier ? ' ' + modifier : '');
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', onClick);

    return button;
}

/* Просмотр заказа */
function showOverview(order) {
    const modal = openModal('Просмотр заказа');
    const body = modal.body;

    addRow(body, 'Дата оформления', formatDate(order.created_at));

    addSection(body, 'Доставка');
    addRow(body, 'Имя получателя', order.full_name);
    addRow(body, 'Адрес доставки', order.delivery_address);
    addRow(body, 'Время доставки', order.delivery_type === 'by_time' ? formatTime(order.delivery_time) : 'Как можно скорее');
    addRow(body, 'Телефон', order.phone);
    addRow(body, 'Email', order.email);

    addSection(body, 'Комментарий');
    const comment = document.createElement('p');
    comment.className = 'modal__value';
    comment.textContent = order.comment || '—';
    body.append(comment);

    addOrderContent(body, order);

    modal.footer.append(createButton('ОК', '', function () {
        modal.modal.remove();
    }));
}

/* Редактирование заказа */
function showEdit(order) {
    const modal = openModal('Редактирование заказа');
    const body = modal.body;

    addRow(body, 'Дата оформления', formatDate(order.created_at));

    addSection(body, 'Доставка');

    const nameInput = document.createElement('input');
    nameInput.className = 'modal__input';
    nameInput.type = 'text';
    nameInput.value = order.full_name;

    const addressInput = document.createElement('input');
    addressInput.className = 'modal__input';
    addressInput.type = 'text';
    addressInput.value = order.delivery_address;

    const typeWrapper = document.createElement('div');

    const nowRadio = document.createElement('input');
    nowRadio.type = 'radio';
    nowRadio.name = 'edit-delivery-type';
    nowRadio.value = 'now';
    nowRadio.id = 'edit-delivery-now';

    const byTimeRadio = document.createElement('input');
    byTimeRadio.type = 'radio';
    byTimeRadio.name = 'edit-delivery-type';
    byTimeRadio.value = 'by_time';
    byTimeRadio.id = 'edit-delivery-time';

    const nowLabel = document.createElement('label');
    nowLabel.className = 'modal__radio';
    nowLabel.htmlFor = 'edit-delivery-now';
    nowLabel.append(nowRadio, document.createTextNode('Как можно скорее'));

    const byTimeLabel = document.createElement('label');
    byTimeLabel.className = 'modal__radio';
    byTimeLabel.htmlFor = 'edit-delivery-time';
    byTimeLabel.append(byTimeRadio, document.createTextNode('Ко времени'));

    typeWrapper.append(nowLabel, byTimeLabel);

    if (order.delivery_type === 'by_time') {
        byTimeRadio.checked = true;
    } else {
        nowRadio.checked = true;
    }

    const timeInput = document.createElement('input');
    timeInput.className = 'modal__input';
    timeInput.type = 'time';
    timeInput.min = '07:00';
    timeInput.max = '23:00';
    timeInput.step = '300';
    timeInput.value = order.delivery_time ? formatTime(order.delivery_time) : '';

    const phoneInput = document.createElement('input');
    phoneInput.className = 'modal__input';
    phoneInput.type = 'tel';
    phoneInput.value = order.phone;

    const emailInput = document.createElement('input');
    emailInput.className = 'modal__input';
    emailInput.type = 'email';
    emailInput.value = order.email;

    addControlRow(body, 'Имя получателя', nameInput);
    addControlRow(body, 'Адрес доставки', addressInput);
    addControlRow(body, 'Тип доставки', typeWrapper);
    addControlRow(body, 'Время доставки', timeInput);
    addControlRow(body, 'Телефон', phoneInput);
    addControlRow(body, 'Email', emailInput);

    addSection(body, 'Комментарий');
    const commentInput = document.createElement('textarea');
    commentInput.className = 'modal__input modal__textarea';
    commentInput.value = order.comment || '';
    body.append(commentInput);

    addOrderContent(body, order);

    modal.footer.append(
        createButton('Отмена', '', function () {
            modal.modal.remove();
        }),
        createButton('Сохранить', 'modal__button--primary', async function () {
            const data = {
                full_name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                phone: phoneInput.value.trim(),
                delivery_address: addressInput.value.trim(),
                delivery_type: byTimeRadio.checked ? 'by_time' : 'now',
                comment: commentInput.value.trim()
            };

            if (timeInput.value) {
                data.delivery_time = timeInput.value;
            }

            try {
                await apiRequest('/labs/api/orders/' + order.id, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                modal.modal.remove();
                showNotification('Заказ успешно изменён');
                await refreshOrders();
            } catch (error) {
                console.error(error);
                showNotification('Не удалось изменить заказ. Попробуйте ещё раз');
            }
        })
    );
}

/* Удаление заказа */
function showDelete(order) {
    const modal = openModal('Удаление заказа');

    const text = document.createElement('p');
    text.className = 'modal__text';
    text.textContent = 'Вы уверены, что хотите удалить заказ?';
    modal.body.append(text);

    modal.footer.append(
        createButton('Отмена', '', function () {
            modal.modal.remove();
        }),
        createButton('Да', 'modal__button--danger', async function () {
            try {
                await apiRequest('/labs/api/orders/' + order.id, {
                    method: 'DELETE'
                });

                modal.modal.remove();
                showNotification('Заказ удалён');
                await refreshOrders();
            } catch (error) {
                console.error(error);
                showNotification('Не удалось удалить заказ. Попробуйте ещё раз');
            }
        })
    );
}

/* ---------- Обработчики ---------- */

ordersBody.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) {
        return;
    }

    const button = event.target.closest('.orders-table__action');

    if (!button) {
        return;
    }

    const order = orders.find(function (item) {
        return String(item.id) === button.dataset.id;
    });

    if (!order) {
        return;
    }

    if (button.dataset.action === 'view') {
        showOverview(order);
    } else if (button.dataset.action === 'edit') {
        showEdit(order);
    } else if (button.dataset.action === 'remove') {
        showDelete(order);
    }
});

/* ---------- Инициализация ---------- */

loadDishes()
    .then(function () {
        return refreshOrders();
    })
    .catch(function (error) {
        console.error(error);
        ordersEmpty.hidden = false;

        if (!API_KEY) {
            showNotification('Не указан ключ доступа к API. Добавьте его в файл js/config.js');
        } else {
            showNotification('Не удалось загрузить список заказов');
        }
    });

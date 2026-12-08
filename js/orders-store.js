/* Работа с заказами: API Политеха или локальное хранилище браузера */
/* global API_URL, API_KEY, getDataSource */

const LOCAL_ORDERS_KEY = 'local-orders';

function readLocalOrders() {
    try {
        return JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
    } catch (error) {
        console.error(error);
        return [];
    }
}

function writeLocalOrders(orders) {
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
}

function getNextLocalId(orders) {
    return orders.reduce(function (max, order) {
        return Math.max(max, Number(order.id) || 0);
    }, 0) + 1;
}

function createLocalOrder(orderData) {
    const orders = readLocalOrders();
    const now = new Date().toISOString();

    const order = Object.assign({
        id: getNextLocalId(orders),
        created_at: now,
        updated_at: now
    }, orderData);

    orders.push(order);
    writeLocalOrders(orders);

    return order;
}

function updateLocalOrder(id, orderData) {
    const orders = readLocalOrders();

    const index = orders.findIndex(function (order) {
        return String(order.id) === String(id);
    });

    if (index === -1) {
        throw new Error('Заказ не найден');
    }

    orders[index] = Object.assign({}, orders[index], orderData, {
        updated_at: new Date().toISOString()
    });

    writeLocalOrders(orders);

    return orders[index];
}

function deleteLocalOrder(id) {
    const orders = readLocalOrders();

    const rest = orders.filter(function (order) {
        return String(order.id) !== String(id);
    });

    if (rest.length === orders.length) {
        throw new Error('Заказ не найден');
    }

    writeLocalOrders(rest);

    return { id: id };
}

async function apiOrdersRequest(path, options) {
    const response = await fetch(API_URL + path + '?api_key=' + encodeURIComponent(API_KEY), options || {});

    if (!response.ok) {
        throw new Error('Сервер вернул ошибку: ' + response.status);
    }

    return response.json();
}

/* Возвращает { data, source } — источник, из которого реально получены данные */
window.getOrders = async function () {
    const source = getDataSource();

    if (source === 'local') {
        return { data: readLocalOrders(), source: 'local' };
    }

    if (source === 'api') {
        return { data: await apiOrdersRequest('/labs/api/orders'), source: 'api' };
    }

    if (!API_KEY) {
        return { data: readLocalOrders(), source: 'local' };
    }

    try {
        return { data: await apiOrdersRequest('/labs/api/orders'), source: 'api' };
    } catch (error) {
        console.error(error);
        return { data: readLocalOrders(), source: 'local', fallback: true };
    }
};

window.createOrder = async function (orderData) {
    const source = getDataSource();

    if (source === 'local' || (source === 'auto' && !API_KEY)) {
        return { data: createLocalOrder(orderData), source: 'local' };
    }

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
    };

    if (source === 'api') {
        return { data: await apiOrdersRequest('/labs/api/orders', options), source: 'api' };
    }

    try {
        return { data: await apiOrdersRequest('/labs/api/orders', options), source: 'api' };
    } catch (error) {
        console.error(error);
        return { data: createLocalOrder(orderData), source: 'local', fallback: true };
    }
};

window.updateOrder = async function (id, orderData, source) {
    if (source === 'local') {
        return { data: updateLocalOrder(id, orderData), source: 'local' };
    }

    return {
        data: await apiOrdersRequest('/labs/api/orders/' + id, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        }),
        source: 'api'
    };
};

window.deleteOrder = async function (id, source) {
    if (source === 'local') {
        return { data: deleteLocalOrder(id), source: 'local' };
    }

    return {
        data: await apiOrdersRequest('/labs/api/orders/' + id, {
            method: 'DELETE'
        }),
        source: 'api'
    };
};

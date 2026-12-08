/* Загрузка данных о блюдах: API Политеха или локальный api.json */
/* global API_URL, API_KEY, getDataSource, setSourceStatus */

const DISHES_API_URL = 'api.json';
const DISHES_API_PATH = '/labs/api/dishes';

async function fetchDishesFromApi() {
    const response = await fetch(API_URL + DISHES_API_PATH + '?api_key=' + encodeURIComponent(API_KEY));

    if (!response.ok) {
        throw new Error('Сервер вернул ошибку: ' + response.status);
    }

    return response.json();
}

async function fetchDishesFromFile() {
    const response = await fetch(DISHES_API_URL);

    if (!response.ok) {
        throw new Error('Не удалось загрузить блюда: ' + response.status);
    }

    return response.json();
}

window.loadDishes = async function () {
    const source = getDataSource();
    let dishes = null;

    if (source === 'api' || (source === 'auto' && API_KEY)) {
        try {
            dishes = await fetchDishesFromApi();
            window.dishesSource = 'api';
        } catch (error) {
            console.error(error);

            if (source === 'api') {
                throw error;
            }
        }
    }

    if (!dishes) {
        dishes = await fetchDishesFromFile();
        window.dishesSource = 'local';
    }

    window.dishes = dishes;
    setSourceStatus(window.dishesSource === 'api' ? 'API' : 'локальные данные');

    return window.dishes;
};

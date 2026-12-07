/* Загрузка данных о блюдах с API */
const DISHES_API_URL = 'api.json';

window.loadDishes = async function () {
    const response = await fetch(DISHES_API_URL);

    if (!response.ok) {
        throw new Error('Не удалось загрузить блюда: ' + response.status);
    }

    window.dishes = await response.json();

    return window.dishes;
};

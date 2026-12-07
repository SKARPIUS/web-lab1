/* Загрузка данных о блюдах с API */
const DISHES_API_URL = 'api.json';

async function loadDishes() {
    try {
        const response = await fetch(DISHES_API_URL);

        if (!response.ok) {
            throw new Error('Не удалось загрузить блюда: ' + response.status);
        }

        const data = await response.json();

        window.dishes = data;
        window.renderDishes();
    } catch (error) {
        console.error(error);
    }
}

loadDishes();

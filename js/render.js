/* =========================================================================
   Лабораторная работа № 4 — вывод карточек блюд на страницу.
   Файл подключается в menu.html ПОСЛЕ data.js (там уже создан window.dishes)
   и ДО order.js (он потом навешивает обработчики на кнопки).
   ========================================================================= */

/* Создаёт HTML-разметку одной карточки блюда.
   Возвращает строку с тегами — её вставим на страницу через insertAdjacentHTML. */
function createDishMarkup(dish) {
    // Шаблонная строка (обратные кавычки) позволяет вставлять значения через ${...}
    return `
        <div class="dish" data-dish="${dish.keyword}">
            <img class="dish__image" src="images/menu/${dish.image}.jpg" alt="${dish.name}" width="900" height="900">
            <p class="dish__price">${dish.price}&#160;₽</p>
            <p class="dish__name">${dish.name}</p>
            <p class="dish__weight">${dish.count}</p>
            <button class="dish__button" type="button">Добавить</button>
        </div>
    `;
    /* data-dish="${dish.keyword}" — атрибут с латинским названием блюда.
       По нему order.js потом найдёт блюдо в массиве, когда нажмут «Добавить». */
}

/* Перебираем все контейнеры категорий на странице.
   [data-dishes] — селектор по атрибуту: находит div.dishes с data-dishes="soup"
   и т. д. Таких контейнеров три — по одному на категорию. */
document.querySelectorAll('[data-dishes]').forEach(function (container) {
    /* Какую категорию выводить в этот контейнер — берём из data-dishes="..." */
    const category = container.dataset.dishes;

    /* Отбираем блюда своей категории из общего массива...
       filter оставляет только те объекты, у которых dish.category === category.
       ...затем сортируем по названию по алфавиту (localeCompare с 'ru'
       правильно сортирует и русские буквы). */
    const categoryDishes = window.dishes
        .filter(function (dish) {
            return dish.category === category;
        })
        .sort(function (first, second) {
            return first.name.localeCompare(second.name, 'ru');
        });

    /* Для каждого блюда создаём карточку и добавляем её в конец контейнера.
       insertAdjacentHTML('beforeend', ...) вставляет HTML внутрь контейнера
       после уже существующих элементов. */
    categoryDishes.forEach(function (dish) {
        container.insertAdjacentHTML('beforeend', createDishMarkup(dish));
    });
});

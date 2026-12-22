/* =========================================================================
   Лабораторная работа № 5 — фильтрация блюд в каждой категории.
   Файл подключается в menu.html ПОСЛЕ render.js (карточки уже созданы)
   и order.js. Фильтр только скрывает/показывает карточки — сам заказ не меняется.
   ========================================================================= */

/* Перебираем все блоки фильтров на странице — их пять, по одному на категорию.
   Внутри каждого .filters — кнопки .filters__button с data-kind. */
document.querySelectorAll('.filters').forEach(function (filters) {
    /* Один обработчик клика на весь блок фильтров (делегирование). */
    filters.addEventListener('click', function (event) {
        if (!(event.target instanceof Element)) {
            return;
        }

        /* Реагируем только на кнопку фильтра, а не на сам блок */
        const button = event.target.closest('.filters__button');
        if (!button) {
            return;
        }

        /* Секция, в которой находится блок фильтров (нужна, чтобы найти её карточки) */
        const section = filters.closest('.menu-section');

        /* Запоминаем, была ли нажатая кнопка уже активна:
           повторный клик по активному фильтру должен снять фильтр. */
        const wasActive = button.classList.contains('active');

        /* Снимаем класс active со всех кнопок этого блока —
           активным может быть только один фильтр. */
        filters.querySelectorAll('.filters__button').forEach(function (item) {
            item.classList.remove('active');
        });

        /* Если кнопка не была активна — делаем её активной (подсветка в CSS).
           Если была — оставляем все снятыми (фильтр выключен). */
        if (!wasActive) {
            button.classList.add('active');
        }

        /* Значение фильтра для показа: либо kind из data-kind,
           либо null, если фильтр выключен (повторный клик). */
        const kind = wasActive ? null : button.dataset.kind;

        /* Контейнер с карточками именно этой секции */
        const container = section.querySelector('[data-dishes]');

        /* Перебираем все карточки в контейнере */
        container.querySelectorAll('.dish').forEach(function (card) {
            /* Находим блюдо в массиве по data-dish карточки */
            const dish = window.dishes.find(function (item) {
                return item.keyword === card.dataset.dish;
            });

            /* Карточка скрывается, если фильтр выбран и вид блюда не совпадает.
               Если фильтр не выбран (kind === null) или вид совпал — карточка видна.
               card.hidden = true работает, потому что в CSS есть .dish[hidden] { display: none; } */
            card.hidden = Boolean(kind) && !(dish && dish.kind === kind);
        });
    });
});

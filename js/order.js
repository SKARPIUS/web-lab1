/* =========================================================================
   Лабораторная работа № 4 — выбор блюд, подсчёт стоимости заказа
   и заполнение скрытых полей формы.
   Файл подключается в menu.html ПОСЛЕ data.js и render.js.

   В лабе 5 добавлены категории salad (салат/стартер) и dessert (десерт),
   поэтому в selectedDishes и emptyDishTexts стало по пять ключей.
   ========================================================================= */

/* Состояние заказа: в каждой категории хранится выбранный объект блюда
   или null, если в этой категории ничего не выбрано.
   Ключи совпадают с названиями категорий, с data-summary в сводке
   и с именами скрытых полей формы. */
const selectedDishes = {
    soup: null,
    main_course: null,
    salad: null,       // салат/стартер (новая категория лабы 5)
    beverage: null,
    dessert: null      // десерт (новая категория лабы 5)
};

/* Тексты для пустых категорий (когда что-то выбрано, но конкретно эта — нет).
   У супа, главного блюда и салата — «Блюдо не выбрано»,
   у напитка — «Напиток не выбран», у десерта — «Десерт не выбран». */
const emptyDishTexts = {
    soup: 'Блюдо не выбрано',
    main_course: 'Блюдо не выбрано',
    salad: 'Блюдо не выбрано',
    beverage: 'Напиток не выбран',
    dessert: 'Десерт не выбран'
};

/* Ссылки на элементы раздела «Ваш заказ» — их ищем один раз при загрузке:
   .order-summary — весь блок сводки;
   .order-summary__empty — текст «Ничего не выбрано»;
   [data-summary="total"] — блок итоговой стоимости;
   .order-summary__total-price — элемент, куда пишем сумму. */
const summaryElement = document.querySelector('.order-summary');
const emptyElement = summaryElement.querySelector('.order-summary__empty');
const totalElement = summaryElement.querySelector('[data-summary="total"]');
const totalPriceElement = summaryElement.querySelector('.order-summary__total-price');

/* Поиск блюда в массиве по значению data-dish карточки (латинскому keyword).
   window.dishes пришёл из data.js. find возвращает первый подходящий объект
   или undefined, если ничего не нашёл. */
function findDish(keyword) {
    return window.dishes.find(function (dish) {
        return dish.keyword === keyword;
    });
}

/* Форматируем цену: 195 → "195₽" */
function getPriceText(price) {
    return price + '₽';
}

/* Главная функция: перерисовывает весь раздел «Ваш заказ» по текущему состоянию.
   Вызывается при каждом клике «Добавить», при сбросе формы и один раз при загрузке. */
function renderOrder() {
    /* Собираем список выбранных блюд: берём значения из selectedDishes
       и убираем null (невыбранные категории). */
    const chosenDishes = Object.keys(selectedDishes)
        .map(function (category) {
            return selectedDishes[category];
        })
        .filter(function (dish) {
            return dish !== null;
        });

    /* Есть ли хоть одно выбранное блюдо — от этого зависит видимость блоков */
    const hasDishes = chosenDishes.length > 0;
    let total = 0;

    /* Если блюда выбраны — прячем текст «Ничего не выбрано»,
       если нет — показываем его. */
    emptyElement.hidden = hasDishes;

    /* Проходим по всем категориям заказа и обновляем их строки */
    Object.keys(selectedDishes).forEach(function (category) {
        const dish = selectedDishes[category];
        /* Находим блок нужной категории по data-summary="soup" и т. д. */
        const item = summaryElement.querySelector('[data-summary="' + category + '"]');
        const dishElement = item.querySelector('.order-summary__dish');

        /* Показываем категории только когда что-то выбрано (иначе они скрыты) */
        item.hidden = !hasDishes;

        if (dish) {
            /* Блюдо выбрано: прибавляем его цену к итогу и пишем «Название 195₽» */
            total = total + dish.price;
            dishElement.textContent = dish.name + ' ' + getPriceText(dish.price);
        } else {
            /* Блюдо в этой категории не выбрано — выводим подсказку
               «Блюдо не выбрано» / «Напиток не выбран». */
            dishElement.textContent = emptyDishTexts[category];
        }
    });

    /* Блок «Стоимость заказа» показываем только если есть выбранные блюда */
    totalElement.hidden = !hasDishes;
    totalPriceElement.textContent = getPriceText(total);

    /* Выделяем выбранные карточки рамкой:
       у каждой карточки .dish берём data-dish (keyword), находим блюдо
       и проверяем, совпадает ли оно с выбранным в его категории. */
    document.querySelectorAll('.dish').forEach(function (card) {
        const dish = findDish(card.dataset.dish);
        const isSelected = Boolean(dish) && selectedDishes[dish.category] === dish;
        /* classList.toggle добавляет класс dish--selected, если isSelected = true,
           и убирает его, если false. */
        card.classList.toggle('dish--selected', isSelected);
    });

    /* Заполняем скрытые поля формы: туда пишется keyword выбранного блюда,
       чтобы на сервер ушли латинские названия (soup=gaspacho и т. д.). */
    document.querySelectorAll('.order-form input[type="hidden"]').forEach(function (input) {
        const dish = selectedDishes[input.name];
        input.value = dish ? dish.keyword : '';
    });
}

/* Обработчик клика по кнопке «Добавить».
   Слушаем клики на всём документе (делегирование), потому что карточки
   создаются скриптом и на момент загрузки их ещё нет в DOM. */
document.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) {
        return;
    }

    /* closest ищет ближайший элемент с классом .dish__button —
       так срабатывает только клик по кнопке, а не по карточке */
    const button = event.target.closest('.dish__button');
    if (!button) {
        return;
    }

    /* Поднимаемся от кнопки к карточке, берём её data-dish и находим блюдо */
    const card = button.closest('.dish');
    const dish = findDish(card.dataset.dish);
    if (!dish) {
        return;
    }

    /* Запоминаем блюдо в его категории (другое блюдо этой категории заменится)
       и перерисовываем сводку. */
    selectedDishes[dish.category] = dish;
    renderOrder();
});

/* Кнопка «Сбросить» очищает и выбранные блюда:
   возвращаем все категории в null и перерисовываем сводку. */
document.querySelector('.order-form').addEventListener('reset', function () {
    Object.keys(selectedDishes).forEach(function (category) {
        selectedDishes[category] = null;
    });
    renderOrder();
});

/* Первая отрисовка при загрузке страницы: покажет «Ничего не выбрано»
   и скроет блоки категорий и итог. */
renderOrder();

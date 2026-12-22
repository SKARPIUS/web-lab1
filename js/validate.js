/* =========================================================================
   Лабораторная работа № 6 — проверка состава ланча и уведомления.
   Файл подключается в menu.html ПОСЛЕ order.js (там объявлен selectedDishes).

   Правила комбо (десерт можно добавить к любому заказу, поэтому в проверке
   он не участвует). Допустимые наборы:
       суп + главное + салат + напиток
       суп + главное + напиток
       суп + салат + напиток
       главное + салат + напиток
       главное + напиток
   Всё остальное — ошибка, и для каждой ошибки свой текст уведомления.
   ========================================================================= */

/* selectedDishes объявлен в order.js как const. Оба файла — обычные (не модули)
   скрипты и делят общую глобальную область, поэтому validate.js его видит.
   Строка ниже — подсказка для ESLint, чтобы он не ругался на «неизвестную» переменную. */
/* global selectedDishes */

const orderForm = document.querySelector('.order-form');
const submitButton = orderForm.querySelector('[type="submit"]');

/* Возвращает текст ошибки, если состав заказа не подходит ни под одно комбо,
   или null, если всё в порядке.

   Функция проверяет только «есть ли блюдо в категории» — Boolean(объект)
   превращает выбранное блюдо (или null) в true/false. */
function getComboError() {
    const hasSoup = Boolean(selectedDishes.soup);
    const hasMain = Boolean(selectedDishes.main_course);
    const hasSalad = Boolean(selectedDishes.salad);
    const hasDrink = Boolean(selectedDishes.beverage);
    const hasDessert = Boolean(selectedDishes.dessert);

    /* 1. Не выбрано вообще ничего (десерт тоже не выбран) */
    if (!hasSoup && !hasMain && !hasSalad && !hasDrink && !hasDessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    /* 2. Нет напитка, но без напитка нельзя, если выбрано главное блюдо
          или пара суп + салат. */
    if (!hasDrink && (hasMain || (hasSoup && hasSalad))) {
        return 'Выберите напиток';
    }

    /* 3. Выбран только суп (без главного и салата) */
    if (hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо/салат/стартер';
    }

    /* 4. Выбран только салат/стартер (без супа и главного) */
    if (hasSalad && !hasSoup && !hasMain) {
        return 'Выберите суп или главное блюдо';
    }

    /* 5. Остальные неверные варианты (например, только напиток или только десерт) */
    if (!hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо';
    }

    /* Сюда попадаем, только если набор совпал с одним из пяти комбо */
    return null;
}

/* Создаёт уведомление (модальное окно) с текстом ошибки и кнопкой «Окей 👌».
   Окно не написано в HTML — оно создаётся динамически и вставляется в body. */
function showNotification(text) {
    /* Если уведомление уже открыто — удаляем его, чтобы не было двух окон */
    const previous = document.querySelector('.notification');

    if (previous) {
        previous.remove();
    }

    /* Сам блок уведомления (стили .notification в css/menu.css:
       position: fixed, по центру экрана, поверх остальных элементов) */
    const notification = document.createElement('div');
    notification.className = 'notification';

    /* Текст уведомления */
    const notificationText = document.createElement('p');
    notificationText.className = 'notification__text';
    notificationText.textContent = text;

    /* Кнопка «Окей 👌»: type="button" — не отправляет форму */
    const okButton = document.createElement('button');
    okButton.className = 'notification__button';
    okButton.type = 'button';
    okButton.textContent = 'Окей 👌';

    /* Клик по кнопке закрывает уведомление — удаляем его из DOM */
    okButton.addEventListener('click', function () {
        notification.remove();
    });

    /* Собираем уведомление: текст + кнопка, затем добавляем в конец body */
    notification.append(notificationText, okButton);
    document.body.append(notification);
}

/* Обработчик проверки: если набор неверный — отменяем отправку формы
   и показываем уведомление; если верный — ничего не делаем, форма уходит сама. */
function checkCombo(event) {
    const errorText = getComboError();

    if (errorText) {
        event.preventDefault();
        showNotification(errorText);
    }
}

/* Проверка при отправке формы (нажали submit или Enter) */
orderForm.addEventListener('submit', checkCombo);

/* Проверка ещё и при клике на кнопку «Отправить»:
   так уведомление о неверном составе появится раньше, чем браузер начнёт
   проверять обязательные поля (required) и покажет свои подсказки. */
submitButton.addEventListener('click', checkCombo);

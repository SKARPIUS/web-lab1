/* global selectedDishes */

/* Проверка состава ланча при отправке формы и уведомления */
const orderForm = document.querySelector('.order-form');
const submitButton = orderForm.querySelector('[type="submit"]');

/* Возвращает текст уведомления, если состав заказа не совпадает ни с одним комбо */
function getComboError() {
    const hasSoup = Boolean(selectedDishes.soup);
    const hasMain = Boolean(selectedDishes.main_course);
    const hasSalad = Boolean(selectedDishes.salad);
    const hasDrink = Boolean(selectedDishes.beverage);
    const hasDessert = Boolean(selectedDishes.dessert);

    if (!hasSoup && !hasMain && !hasSalad && !hasDrink && !hasDessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    if (!hasDrink && (hasMain || (hasSoup && hasSalad))) {
        return 'Выберите напиток';
    }

    if (hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо/салат/стартер';
    }

    if (hasSalad && !hasSoup && !hasMain) {
        return 'Выберите суп или главное блюдо';
    }

    if (!hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо';
    }

    return null;
}

/* Динамическое создание уведомления */
function showNotification(text) {
    const previous = document.querySelector('.notification');

    if (previous) {
        previous.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';

    const notificationText = document.createElement('p');
    notificationText.className = 'notification__text';
    notificationText.textContent = text;

    const okButton = document.createElement('button');
    okButton.className = 'notification__button';
    okButton.type = 'button';
    okButton.textContent = 'Окей 👌';

    okButton.addEventListener('click', function () {
        notification.remove();
    });

    notification.append(notificationText, okButton);
    document.body.append(notification);
}

function checkCombo(event) {
    const errorText = getComboError();

    if (errorText) {
        event.preventDefault();
        showNotification(errorText);
    }
}

orderForm.addEventListener('submit', checkCombo);

/* Проверка при клике на кнопку — раньше, чем браузер проверит обязательные поля */
submitButton.addEventListener('click', checkCombo);

/* Динамическое создание уведомления */
window.showNotification = function (text) {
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
};

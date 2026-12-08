/* Переключатель источника данных: API Политеха, локальные данные или автовыбор */
const SOURCE_STORAGE_KEY = 'data-source';

const SOURCE_OPTIONS = [
    { value: 'auto', label: 'Авто' },
    { value: 'api', label: 'API' },
    { value: 'local', label: 'Локально' }
];

function getDataSource() {
    const stored = localStorage.getItem(SOURCE_STORAGE_KEY);

    return stored || 'auto';
}

function setDataSource(value) {
    localStorage.setItem(SOURCE_STORAGE_KEY, value);
}

/* Показывает, откуда реально были взяты данные */
function setSourceStatus(text) {
    const status = document.getElementById('source-status');

    if (status) {
        status.textContent = text ? '(' + text + ')' : '';
    }
}

function renderSourceSwitch() {
    const header = document.querySelector('.header');

    if (!header) {
        return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'source-switch';

    const label = document.createElement('span');
    label.className = 'source-switch__label';
    label.textContent = 'Источник данных:';
    wrapper.append(label);

    const current = getDataSource();

    SOURCE_OPTIONS.forEach(function (option) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'source-switch__button' + (option.value === current ? ' active' : '');
        button.textContent = option.label;
        button.title = 'Данные с API Политеха или локальные (api.json, localStorage)';
        button.addEventListener('click', function () {
            setDataSource(option.value);
            window.location.reload();
        });
        wrapper.append(button);
    });

    const status = document.createElement('span');
    status.className = 'source-switch__status';
    status.id = 'source-status';
    wrapper.append(status);

    header.append(wrapper);
}

window.getDataSource = getDataSource;
window.setDataSource = setDataSource;
window.setSourceStatus = setSourceStatus;

renderSourceSwitch();

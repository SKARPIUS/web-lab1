/* Фильтрация блюд в каждой категории */
document.querySelectorAll('.filters').forEach(function (filters) {
    filters.addEventListener('click', function (event) {
        if (!(event.target instanceof Element)) {
            return;
        }

        const button = event.target.closest('.filters__button');
        if (!button) {
            return;
        }

        const section = filters.closest('.menu-section');
        const wasActive = button.classList.contains('active');

        filters.querySelectorAll('.filters__button').forEach(function (item) {
            item.classList.remove('active');
        });

        if (!wasActive) {
            button.classList.add('active');
        }

        const kind = wasActive ? null : button.dataset.kind;
        const container = section.querySelector('[data-dishes]');

        container.querySelectorAll('.dish').forEach(function (card) {
            const dish = window.dishes.find(function (item) {
                return item.keyword === card.dataset.dish;
            });

            card.hidden = Boolean(kind) && !(dish && dish.kind === kind);
        });
    });
});

/* =========================================================================
   Лабораторная работа № 5 — массив всех блюд сайта (30 штук).
   Файл подключается в menu.html ПЕРВЫМ (до render.js, order.js, filters.js).

   Поля каждого объекта:
       keyword  — латинское уникальное название (уходит в data-dish и скрытые поля);
       name     — название для пользователя;
       price    — цена в рублях (число);
       category — категория: 'soup' | 'main_course' | 'salad' | 'beverage' | 'dessert';
       count    — вес/объём строкой («350 г», «300 мл»);
       image    — путь к картинке без папки и расширения (добавится images/menu/… .jpg);
       kind     — вид блюда — по нему работают фильтры (новое поле в лабе 5):
                    супы, главные блюда и салаты: 'fish' | 'meat' | 'veg';
                    напитки:                     'cold' | 'hot';
                    десерты:                     'small' | 'medium' | 'large'.

   В каждой категории по 6 блюд (распределение по kind — как в задании).
   ========================================================================= */

window.dishes = [
    /* ---------------- СУПЫ (category: 'soup', kind: fish/meat/veg) ---------------- */
    {
        keyword: 'gaspacho',
        name: 'Гаспачо',
        price: 195,
        category: 'soup',
        count: '350 г',
        image: 'soups/gazpacho',
        kind: 'veg'          // вегетарианский
    },
    {
        keyword: 'mushroom_soup',
        name: 'Грибной суп-пюре',
        price: 185,
        category: 'soup',
        count: '330 г',
        image: 'soups/mushroom_soup',
        kind: 'veg'
    },
    {
        keyword: 'norwegian_soup',
        name: 'Норвежский суп',
        price: 270,
        category: 'soup',
        count: '330 г',
        image: 'soups/norwegian_soup',
        kind: 'fish'         // рыбный
    },
    {
        keyword: 'ramen',
        name: 'Рамен',
        price: 375,
        category: 'soup',
        count: '425 г',
        image: 'soups/ramen',
        kind: 'meat'         // мясной
    },
    {
        keyword: 'tom_yam',
        name: 'Том Ям с креветками',
        price: 650,
        category: 'soup',
        count: '500 г',
        image: 'soups/tomyum',
        kind: 'fish'
    },
    {
        keyword: 'chicken_soup',
        name: 'Куриный суп',
        price: 330,
        category: 'soup',
        count: '350 г',
        image: 'soups/chicken',
        kind: 'meat'
    },

    /* ---------------- ГЛАВНЫЕ БЛЮДА (category: 'main_course', kind: fish/meat/veg) ---------------- */
    {
        keyword: 'lasagna',
        name: 'Лазанья',
        price: 385,
        category: 'main_course',
        count: '310 г',
        image: 'main_course/lasagna',
        kind: 'meat'
    },
    {
        keyword: 'fried_potatoes_with_mushrooms',
        name: 'Жареная картошка с грибами',
        price: 150,
        category: 'main_course',
        count: '250 г',
        image: 'main_course/friedpotatoeswithmushrooms1',
        kind: 'veg'
    },
    {
        keyword: 'chicken_cutlets_with_mashed_potatoes',
        name: 'Котлеты из курицы с картофельным пюре',
        price: 225,
        category: 'main_course',
        count: '280 г',
        image: 'main_course/chickencutletsandmashedpotatoes',
        kind: 'meat'
    },
    {
        keyword: 'fish_cutlet_with_rice',
        name: 'Рыбная котлета с рисом и спаржей',
        price: 320,
        category: 'main_course',
        count: '270 г',
        image: 'main_course/fishrice',
        kind: 'fish'
    },
    {
        keyword: 'pizza_margherita',
        name: 'Пицца Маргарита',
        price: 450,
        category: 'main_course',
        count: '470 г',
        image: 'main_course/pizza',
        kind: 'veg'
    },
    {
        keyword: 'shrimp_pasta',
        name: 'Паста с креветками',
        price: 340,
        category: 'main_course',
        count: '280 г',
        image: 'main_course/shrimppasta',
        kind: 'fish'
    },

    /* ---------------- САЛАТЫ И СТАРТЕРЫ (category: 'salad', kind: fish/meat/veg) ---------------- */
    {
        keyword: 'korean_salad_with_egg',
        name: 'Корейский салат с овощами и яйцом',
        price: 330,
        category: 'salad',
        count: '250 г',
        image: 'salads_starters/saladwithegg',
        kind: 'veg'
    },
    {
        keyword: 'caesar_with_chicken',
        name: 'Цезарь с цыпленком',
        price: 370,
        category: 'salad',
        count: '220 г',
        image: 'salads_starters/caesar',
        kind: 'meat'
    },
    {
        keyword: 'caprese',
        name: 'Капрезе с моцареллой',
        price: 350,
        category: 'salad',
        count: '235 г',
        image: 'salads_starters/caprese',
        kind: 'veg'
    },
    {
        keyword: 'tuna_salad',
        name: 'Салат с тунцом',
        price: 480,
        category: 'salad',
        count: '250 г',
        image: 'salads_starters/tunasalad',
        kind: 'fish'
    },
    {
        keyword: 'french_fries_caesar',
        name: 'Картофель фри с соусом Цезарь',
        price: 280,
        category: 'salad',
        count: '235 г',
        image: 'salads_starters/frenchfries1',
        kind: 'veg'
    },
    {
        keyword: 'french_fries_ketchup',
        name: 'Картофель фри с кетчупом',
        price: 260,
        category: 'salad',
        count: '235 г',
        image: 'salads_starters/frenchfries2',
        kind: 'veg'
    },

    /* ---------------- НАПИТКИ (category: 'beverage', kind: cold/hot) ---------------- */
    {
        keyword: 'orange_juice',
        name: 'Апельсиновый сок',
        price: 120,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/orangejuice',
        kind: 'cold'         // холодный
    },
    {
        keyword: 'apple_juice',
        name: 'Яблочный сок',
        price: 90,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/applejuice',
        kind: 'cold'
    },
    {
        keyword: 'carrot_juice',
        name: 'Морковный сок',
        price: 110,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/carrotjuice',
        kind: 'cold'
    },
    {
        keyword: 'cappuccino',
        name: 'Капучино',
        price: 180,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/cappuccino',
        kind: 'hot'          // горячий
    },
    {
        keyword: 'green_tea',
        name: 'Зеленый чай',
        price: 100,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/greentea',
        kind: 'hot'
    },
    {
        keyword: 'black_tea',
        name: 'Черный чай',
        price: 90,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/tea',
        kind: 'hot'
    },

    /* ---------------- ДЕСЕРТЫ (category: 'dessert', kind: small/medium/large) ---------------- */
    {
        keyword: 'baklava',
        name: 'Пахлава',
        price: 220,
        category: 'dessert',
        count: '300 г',
        image: 'desserts/baklava',
        kind: 'medium'       // средняя порция
    },
    {
        keyword: 'cheesecake',
        name: 'Чизкейк',
        price: 240,
        category: 'dessert',
        count: '125 г',
        image: 'desserts/checheesecake',
        kind: 'small'        // маленькая порция
    },
    {
        keyword: 'chocolate_cheesecake',
        name: 'Шоколадный чизкейк',
        price: 260,
        category: 'dessert',
        count: '125 г',
        image: 'desserts/chocolatecheesecake',
        kind: 'small'
    },
    {
        keyword: 'chocolate_cake',
        name: 'Шоколадный торт',
        price: 270,
        category: 'dessert',
        count: '140 г',
        image: 'desserts/chocolatecake',
        kind: 'small'
    },
    {
        keyword: 'donuts_3',
        name: 'Пончики (3 штуки)',
        price: 410,
        category: 'dessert',
        count: '350 г',
        image: 'desserts/donuts',
        kind: 'medium'
    },
    {
        keyword: 'donuts_6',
        name: 'Пончики (6 штук)',
        price: 650,
        category: 'dessert',
        count: '700 г',
        image: 'desserts/donuts2',
        kind: 'large'        // большая порция
    }
];

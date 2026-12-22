/* =========================================================================
   Лабораторная работа № 4 — массив всех блюд сайта.
   Файл подключается в menu.html ПЕРВЫМ (до render.js и order.js).

   Каждый объект — одно блюдо, у него поля:
       keyword  — название на латинице, уникальное; попадает в data-dish и value опций;
       name     — название для показа пользователю;
       price    — цена числом (₽);
       category — категория на английском: 'soup' | 'main_course' | 'beverage';
       count    — вес/объём строкой («350 г», «300 мл»);
       image    — путь к картинке без папки и расширения (к нему добавится images/menu/… .jpg).
   ========================================================================= */

/* window.dishes — массив делаем свойством window, чтобы он был доступен
   из других скриптов страницы (render.js, order.js). */
window.dishes = [
    /* Супы: категория 'soup' */
    {
        keyword: 'norwegian_soup',   // латинский идентификатор блюда
        name: 'Норвежский суп',      // как показываем на странице
        price: 270,                  // цена в рублях
        category: 'soup',            // категория — суп
        count: '330 г',              // вес порции
        image: 'soups/norwegian_soup' // картинка images/menu/soups/norwegian_soup.jpg
    },
    {
        keyword: 'mushroom_soup',
        name: 'Грибной суп-пюре',
        price: 185,
        category: 'soup',
        count: '330 г',
        image: 'soups/mushroom_soup'
    },
    {
        keyword: 'gaspacho',
        name: 'Гаспачо',
        price: 195,
        category: 'soup',
        count: '350 г',
        image: 'soups/gazpacho'
    },

    /* Главные блюда: категория 'main_course' */
    {
        keyword: 'lasagna',
        name: 'Лазанья',
        price: 385,
        category: 'main_course',
        count: '310 г',
        image: 'main/lasagna'
    },
    {
        keyword: 'fried_potatoes_with_mushrooms',
        name: 'Жареная картошка с грибами',
        price: 150,
        category: 'main_course',
        count: '250 г',
        image: 'main/friedpotatoeswithmushrooms1'
    },
    {
        keyword: 'chicken_cutlets_with_mashed_potatoes',
        name: 'Котлеты из курицы с картофельным пюре',
        price: 225,
        category: 'main_course',
        count: '280 г',
        image: 'main/chickencutletsandmashedpotatoes'
    },

    /* Напитки: категория 'beverage' */
    {
        keyword: 'orange_juice',
        name: 'Апельсиновый сок',
        price: 120,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/orangejuice'
    },
    {
        keyword: 'carrot_juice',
        name: 'Морковный сок',
        price: 110,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/carrotjuice'
    },
    {
        keyword: 'apple_juice',
        name: 'Яблочный сок',
        price: 90,
        category: 'beverage',
        count: '300 мл',
        image: 'beverages/applejuice'
    }
];

describe('Домашка автотесты 12.2 - Покемоны', function () {

    it('Проверка покупки авата', function () {
         cy.visit('https://pokemonbattle.ru/'); // Заходим на сайт
         cy.get('#k_email').type('USER_LOGIN') // Вводим верный логин
         cy.get('#k_password').type('USER_PAASSWORD') // Вводим верный  пароль
         cy.get('.MuiButton-root').click() // Нажимаем "Войти"
         cy.get('.header_card_trainer').click() // Переходим на страницу нашего тренера
         cy.get('[data-qa="shop"] > .k_trainer_in_button_wrapper > .k_trainer_in_button_title_no_desc').click(); // Переходим в "Смена аватара"
         cy.get('.available > button').first().click();   // кликаем Купить у первого доступного аватара - взяла из подсказки
         cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4111111111111111'); // Вводим номер карты
         cy.get(':nth-child(1) > .style_1_base_input').type('0430'); //Вводим срок действия карты
         cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125'); // Вводим 3-х значный код карты
         cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('Client'); // Вводим имя пользователя карты
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // Нажимаем "Оплатить"
         cy.get('.style_1_base_input').type('56456'); // Вводим код из смс
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
         cy.get('.payment_status_top_title').contains('Покупка прошла успешно'); //Проверяем уведомление об успешной покупке
         cy.get('.payment_status_top_title').should('be.visible'); //Проверяем что уведомление видно пользователю
         cy.get('.style_1_base_link_blue').should('be.visible'); //Проверяем что кнопка "Вернуться в магазин" видна пользователю
     })
 }) 



// + 1 Зайти на сайт
// + 2 Ввести верный логин
// + 3 Ввести верный пароль
// + 4 Нажать кнопку "Войти"
// + 5 Перейти на страницу своего тренера
// + 6 Перейти на страницу "Смена аватара"
// + 7 Выбрать аватар ??????
// + 8 Нажать кнопку купить
// + 9 ВВести номер карты
// + 10 Ввести срок действия карты
// + 11 Ввести 3-х значный код - 125
// + 12 Ввести имя владельца карты
// + 13 Нажать кнопку "Оплатить"
// + 14 Вводим смс код - 56456
// + 15 Нажать кнопку "Оплатить"
// + 16 Проверить кнопку "Вернуться в магазин"
describe('Домашка автотесты 12.2 - авторизация', function () {

    it('1. Авторизация с верным логином и паролем', function () {
         cy.visit('https://login.qa.studio/'); //заходим на сайт
		 cy.get('#mail').type('german@dolnikov.ru') //вводим верный логин
		 cy.get('#pass').type('qa_one_love1') //вводим верный пароль
		 cy.get('#loginButton').click(); //нажимаем кнопку "Войти"
		 cy.get('#messageHeader').contains('Авторизация прошла успешно'); //проверяем текст об успешной авторизации
		 cy.get('#messageHeader').should('be.visible'); //проверяем что текст виден пользователю
		 cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //проверяем что крестик виден пользователю
     })

        it('2. Проверка восстановления пароля', function () {
         cy.visit('https://login.qa.studio/'); //заходим на сайт
         cy.get('#forgotEmailButton').click(); //нажимаем кнопку "Забыли пароль?"
         cy.get('#mailForgot').type('german@dolnikov.ru') //вводим логин для восстановления пароля
         cy.get('#restoreEmailButton').click(); //нажимаем кнопку "Отправить код"
         cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //проверяем текст на успех отправки емаил
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //проверяем что крестик виден пользователю
     })

        it('3. Авторизация с верным логином и НЕ верным паролем', function () {
         cy.visit('https://login.qa.studio/'); //заходим на сайт
		 cy.get('#mail').type('german@dolnikov.ru') //вводим верный логин
		 cy.get('#pass').type('qa_one_love111') //вводим НЕ верный пароль
		 cy.get('#loginButton').click(); //нажимаем кнопку "Войти"
		 cy.get('#messageHeader').contains('Такого логина или пароля нет'); //проверяем уведомление о не верном логине или пароле
		 cy.get('#messageHeader').should('be.visible'); //проверяем что текст виден пользователю
		 cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //проверяем что крестик виден пользователю
     })

        it('4. Авторизация с НЕ верным логином и верным паролем', function () {
         cy.visit('https://login.qa.studio/'); //заходим на сайт
		 cy.get('#mail').type('ger@dolnikov.ru') //вводим НЕ верный логин
		 cy.get('#pass').type('qa_one_love1') //вводим верный пароль
		 cy.get('#loginButton').click(); //нажимаем кнопку "Войти"
		 cy.get('#messageHeader').contains('Такого логина или пароля нет'); //проверяем уведомление о не верном логине или пароле
		 cy.get('#messageHeader').should('be.visible'); //проверяем что текст виден пользователю
		 cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //проверяем что крестик виден пользователю
     })

        it('5. Авторизация с НЕ валидным логином', function () {
         cy.visit('https://login.qa.studio/'); //заходим на сайт
		 cy.get('#mail').type('germandolnikov.ru') //вводим логин без @
		 cy.get('#pass').type('qa_one_love1') //вводим верный пароль
		 cy.get('#loginButton').click(); //нажимаем кнопку "Войти"
		 cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); //проверяем уведомление об ошибке валидации
		 cy.get('#messageHeader').should('be.visible'); //проверяем что текст виден пользователю
		 cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //проверяем что крестик виден пользователю
     })

        it('6. Авторизация со строчными буквами в логине !БАГ', function () {
         cy.visit('https://login.qa.studio/'); //заходим на сайт
		 cy.get('#mail').type('GerMan@Dolnikov.ru') //вводим верный логин с заглавными буквами
		 cy.get('#pass').type('qa_one_love1') //вводим верный пароль
		 cy.get('#loginButton').click(); //нажимаем кнопку "Войти"
		 cy.get('#messageHeader').contains('Авторизация прошла успешно'); //проверяем текст об успешной авторизации
		 cy.get('#messageHeader').should('be.visible'); //проверяем что текст виден пользователю
		 cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //проверяем что крестик виден пользователю
     })
 }) 

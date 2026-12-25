describe('Account Management Tests', () => {

    // ყველა ტესტის დაწყებამდე შევდივართ ანგარიშში
    beforeEach(() => {
        cy.login();
    });


    // 1. Login Test
    it('should login successfully', () => {

        cy.contains('My Account').should('be.visible');

    });


    // 2. Edit Account Details
    it('should edit account details', () => {

        cy.visit('https://automationteststore.com/index.php?rt=account/edit');

        cy.get('.maintext')
            .contains('My Account Information')
            .should('be.visible');

        cy.contains('Your Personal Details').should('be.visible');

        cy.get('[name="firstname"]')
            .clear()
            .type('TEST123');

        cy.get('[name="lastname"]')
            .clear()
            .type('Password123');

        cy.get('[name="telephone"]')
            .clear()
            .type('1234567890');

        cy.get('[title="Continue"]').click();

        // ვამოწმებთ, რომ ცვლილებები შენახულია
        cy.contains('Your account has been successfully updated!')
            .should('be.visible');

        // ხელახლა ვხსნით პირად ინფორმაციას
        cy.visit('https://automationteststore.com/index.php?rt=account/edit');

        cy.get('[name="firstname"]')
            .should('have.value', 'TEST123');

        cy.get('[name="lastname"]')
            .should('have.value', 'Password123');

        cy.get('[name="telephone"]')
            .should('have.value', '1234567890');

    });


    // 3. Change Address
    it('should change existing address', () => {

        cy.visit('https://automationteststore.com/index.php?rt=account/address');

        cy.get('.maintext')
            .contains('Address Book')
            .should('be.visible');

        cy.contains('Address Book Entries').should('be.visible');

        cy.get('[title="Edit"]').first().click();

        cy.get('[name="address_1"]')
            .clear()
            .type('Nigozeti');

        cy.get('[name="city"]')
            .clear()
            .type('Chiat' );

        cy.get('[name="zone_id"]').select('Imereti');

        cy.get('[title="Continue"]').click();

        // ვამოწმებთ შენახულ მისამართს
        cy.contains('Your address has been successfully updated!')
            .should('be.visible');

        cy.visit('https://automationteststore.com/index.php?rt=account/address');

        cy.contains('Nigozeti').should('be.visible');

    });


    // 4. Change Password
    it('should change password and restore original password', () => {

        const oldPassword = Cypress.env('password');
        const newPassword = 'NewSandro1234';

        cy.visit('https://automationteststore.com/index.php?rt=account/password');

        cy.get('[name="current_password"]')
            .type(oldPassword, { log: false });

        cy.get('[name="password"]')
            .type(newPassword, { log: false });

        cy.get('[name="confirm"]')
            .type(newPassword, { log: false });

        cy.get('[title="Continue"]').click();

        // ვამოწმებთ პაროლის წარმატებით შეცვლას
        cy.contains('Your password has been successfully updated!')
            .should('be.visible');

        // გამოვდივართ ანგარიშიდან
        cy.visit('https://automationteststore.com/index.php?rt=account/logout');

        // ვამოწმებთ ახალ პაროლს Login-ით
        cy.login(newPassword);

        // ვაბრუნებთ თავდაპირველ პაროლს
        cy.visit('https://automationteststore.com/index.php?rt=account/password');

        cy.get('[name="current_password"]')
            .type(newPassword, { log: false });

        cy.get('[name="password"]')
            .type(oldPassword, { log: false });

        cy.get('[name="confirm"]')
            .type(oldPassword, { log: false });

        cy.get('[title="Continue"]').click();

        cy.contains('Your password has been successfully updated!')
            .should('be.visible');

    });

});
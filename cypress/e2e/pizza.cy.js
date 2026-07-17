describe('Sipariş formu testleri', () => {
    beforeEach(() => {
        cy.visit('http://localhost:5173/');
        cy.get('[data-cy="order-button"]').click();
    });
    it('İsim alanına metin girilebilir', () => {
        cy.get('input[name ="name"]')
            .type('Furkan')
            .should('have.value', 'Furkan');

    });
    it('Birden fazla malzeme seçilebilir', () => {
        cy.contains('Sosis').click();
        cy.contains('Sucuk').click();
        cy.contains('Sosis').parent().find('input[type="checkbox"]').should('be.checked');
        cy.contains('Sucuk').parent().find('input[type="checkbox"]').should('be.checked');
    });
    it('Form eksiksiz doldurulduğunda başarı ile gönderilebilir', () => {
        cy.get('input[type="radio"]').first().check();
        cy.get('select[name="dough"]').select('İnce');
        cy.contains('Sosis').click();
        cy.contains('Sucuk').click();
        cy.contains('Mısır').click();
        cy.contains('Biber').click();
        cy.get('input[name ="name"]').type('Furkan');
        cy.get('button[type="submit"]').click();
        cy.contains('SİPARİŞİNİZ ALINDI').should('be.visible');

    });
});
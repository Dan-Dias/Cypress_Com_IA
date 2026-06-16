describe('Home page', () => {
  const elements = {
    fields: {
      logo: 'header .logo',
    },
  };

  it('should visit home page and find the logo', () => {
    cy.visit('/').get(elements.fields.logo);
  });
});

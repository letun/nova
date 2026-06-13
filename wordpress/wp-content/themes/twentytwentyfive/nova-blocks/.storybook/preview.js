// .storybook/preview.js
export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/
    }
  },
  docs: { autodocs: true }
};

export const decorators = [
  (Story) => ({
    components: { Story },
    template: '<div style="padding: 20px;"><Story /></div>'
  })
];

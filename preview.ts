import type { Preview } from "@storybook/react";
import '!style-loader!css-loader!postcss-loader!tailwindcss/tailwind.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    parameters: {
      layout: 'centered',
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,

      },
    },
  },
};

export default preview;

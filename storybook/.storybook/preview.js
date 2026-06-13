/** @type { import('@storybook/react-vite').Preview } */

import "/app/build/nova-frontend.css";

// import $ from "jquery";
// import jQuery from "jquery";
// window.$ = $;
// window.jQuery = jQuery;

// import("/app/build/nova-scripts.js")
//   .then(() => console.log("nova-scripts.js loaded"))
//   .catch((err) => console.error("Error loading nova-scripts:", err));

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
};

export default preview;

import type { Preview } from "@storybook/nextjs-vite";
import { mswLoader } from "msw-storybook-addon/csf3";
// Tailwind and the site's global styles, so stories look like the real site
import "../src/app/globals.css";
import { openSans, playfairDisplay } from "../src/app/utils/fonts";
import { LanguageProvider } from "../src/app/context/LanguageContext";
import { isLanguage } from "../src/app/data/translations";
import { pocketbaseHandlers } from "../src/mocks/pocketbase";

const preview: Preview = {
  // A "Language" menu in the Storybook toolbar: sl, en or de
  globalTypes: {
    language: {
      description: "Language",
      toolbar: {
        title: "Language",
        icon: "globe",
        items: ["sl", "en", "de"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    language: "sl",
  },

  // Like [lang]/layout.tsx: the fonts and the language around every story
  decorators: [
    (Story, context) => {
      const language = isLanguage(context.globals.language) ? context.globals.language : "sl";

      return (
        <div className={`${openSans.variable} ${playfairDisplay.variable} font-sans`}>
          <LanguageProvider language={language}>
            <Story />
          </LanguageProvider>
        </div>
      );
    },
  ],

  // Starts MSW before each story, so PocketBase requests get fake answers
  loaders: [mswLoader()],

  parameters: {
    // Components use next/navigation (useRouter, usePathname) from the App Router
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: "/sl",
      },
    },

    // Every story gets the fake PocketBase data by default.
    // A story can replace the `pocketbase` group, e.g. with emptyHandlers.
    msw: {
      handlers: {
        pocketbase: pocketbaseHandlers,
      },
    },

    // Accessibility problems fail the story's test
    a11y: {
      test: "error",
      config: {
        rules: [
          // Turned off until step 7 (see PLAN.md): the green and light gray
          // text are too light on white, and product/contact card titles
          // skip a heading level. Both need a design decision first.
          { id: "color-contrast", enabled: false },
          { id: "heading-order", enabled: false },
        ],
      },
    },
  },
};

export default preview;

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { getRouter } from "@storybook/nextjs-vite/navigation.mock";
import LanguageSwitcher from "./LanguageSwitcher";

const meta = {
  title: "Layout/Navigation/LanguageSwitcher",
  component: LanguageSwitcher,
  parameters: {
    nextjs: {
      navigation: { pathname: "/sl/products" },
    },
  },
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

// Clicking EN keeps the page and only swaps the language in the URL
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "en" }));
    // Storybook adds its own ?query to the URL, so only the start is checked
    await expect(getRouter().push).toHaveBeenCalledWith(expect.stringMatching(/^\/en\/products/));
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import Navigation from "./Navigation";

// The header is fixed to the top of the page, like on the real site
const meta = {
  title: "Layout/Navigation",
  component: Navigation,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      navigation: { pathname: "/sl/products" },
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// On a phone the links move into the menu behind the ☰ button
export const MobileMenuOpen: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Odpri meni" }));

    // Headless UI shows the menu in a dialog at the end of <body>
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog");
    await expect(within(dialog).getByRole("link", { name: "Izdelki" })).toBeVisible();

    await userEvent.click(within(dialog).getByRole("button", { name: "Zapri meni" }));
    await expect(body.queryByRole("dialog")).toBeNull();
  },
};

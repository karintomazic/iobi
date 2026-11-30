import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import NavigationLinks from "./NavigationLinks";

const meta = {
  title: "Layout/Navigation/NavigationLinks",
  component: NavigationLinks,
  decorators: [
    (Story) => (
      <nav className="flex gap-8 p-6">
        <Story />
      </nav>
    ),
  ],
} satisfies Meta<typeof NavigationLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

// Every link starts with the current language
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Domov" })).toHaveAttribute("href", "/sl");
    await expect(canvas.getByRole("link", { name: "Izdelki" })).toHaveAttribute(
      "href",
      "/sl/products",
    );
  },
};

// On /sl/products the "Izdelki" link is underlined
export const ActiveLink: Story = {
  parameters: {
    nextjs: {
      navigation: { pathname: "/sl/products" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Izdelki" })).toHaveClass("border-primary");
    await expect(canvas.getByRole("link", { name: "Domov" })).toHaveClass("border-transparent");
  },
};

export const English: Story = {
  globals: {
    language: "en",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Products" })).toHaveAttribute(
      "href",
      "/en/products",
    );
  },
};

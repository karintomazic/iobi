import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import NotFoundContent from "./NotFoundContent";

const meta = {
  title: "Pages/NotFound",
  component: NotFoundContent,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof NotFoundContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Strani ni mogoče najti",
    );
    await expect(canvas.getByRole("link", { name: "Na domačo stran" })).toHaveAttribute(
      "href",
      "/sl",
    );
  },
};

export const English: Story = {
  globals: { language: "en" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent("Page not found");
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

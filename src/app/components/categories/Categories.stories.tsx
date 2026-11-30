import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Categories from "./Categories";

const meta = {
  title: "Home/Categories",
  component: Categories,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Categories>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

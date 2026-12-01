import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import HeroImages from "./HeroImages";

const meta = {
  title: "Home/Hero/HeroImages",
  component: HeroImages,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof HeroImages>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

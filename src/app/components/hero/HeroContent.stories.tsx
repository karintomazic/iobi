import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import HeroContent from "./HeroContent";

const meta = {
  title: "Home/Hero/HeroContent",
  component: HeroContent,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof HeroContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import CTABanner from "./CTABanner";

const meta = {
  title: "Home/CTABanner",
  component: CTABanner,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof CTABanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

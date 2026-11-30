import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import GalleryPage from "./page";

const meta = {
  title: "Pages/Gallery",
  component: GalleryPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof GalleryPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

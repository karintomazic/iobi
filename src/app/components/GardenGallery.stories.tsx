import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import GardenGallery from "./GardenGallery";

const meta = {
  title: "Home/GardenGallery",
  component: GardenGallery,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof GardenGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

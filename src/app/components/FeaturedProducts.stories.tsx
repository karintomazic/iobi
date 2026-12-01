import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { emptyHandlers, loadingHandlers } from "@/mocks/pocketbase";
import FeaturedProducts from "./FeaturedProducts";

// The products marked "featured" in PocketBase (up to 4)
const meta = {
  title: "Home/FeaturedProducts",
  component: FeaturedProducts,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof FeaturedProducts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // 5 of the 25 fake products are featured, but only 4 are shown
    await expect(await canvas.findByText("Testni izdelek 5")).toBeInTheDocument();
    await expect(canvas.getAllByText(/Testni izdelek/)).toHaveLength(4);
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

// Gray boxes while PocketBase hasn't answered yet
export const Loading: Story = {
  parameters: {
    msw: { handlers: { pocketbase: loadingHandlers } },
  },
};

// No featured products: the whole section is hidden
export const NoProducts: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("section")).toBeNull());
  },
};

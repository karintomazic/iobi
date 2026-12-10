import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { mockProducts } from "@/mocks/pocketbase";
import FeaturedProducts from "./FeaturedProducts";

// The products marked "featured" in PocketBase (up to 4). The home page loads them on
// the server and passes them in.
const featured = mockProducts.filter((product) => product.featured).slice(0, 4);

const meta = {
  title: "Home/FeaturedProducts",
  component: FeaturedProducts,
  args: {
    items: featured,
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof FeaturedProducts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Testni izdelek 5")).toBeInTheDocument();
    await expect(canvas.getAllByText(/Testni izdelek/)).toHaveLength(4);
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

// No featured products: the whole section is hidden
export const NoProducts: Story = {
  args: {
    items: [],
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("section")).toBeNull();
  },
};

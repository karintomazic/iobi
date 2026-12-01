import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { mockProducts } from "@/mocks/pocketbase";
import ProductCards from "./ProductCards";

const meta = {
  title: "Products/ProductCards",
  component: ProductCards,
  args: {
    items: mockProducts.slice(0, 6),
  },
} satisfies Meta<typeof ProductCards>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

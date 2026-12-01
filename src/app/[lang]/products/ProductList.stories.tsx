import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { mockCategories, mockProducts } from "@/mocks/pocketbase";
import ProductList from "./ProductList";

// The products page without the data loading: everything comes in as props
const meta = {
  title: "Products/ProductList",
  component: ProductList,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    items: mockProducts.slice(0, 20),
    categories: mockCategories,
    selectedCategory: "",
    currentPage: 1,
    totalPages: 2,
    totalItems: 25,
    loading: false,
    onPageChange: fn(),
    onCategoryChange: fn(),
  },
} satisfies Meta<typeof ProductList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  args: {
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    items: [],
    totalPages: 1,
    totalItems: 0,
    selectedCategory: "stebri",
  },
};

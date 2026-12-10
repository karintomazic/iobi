import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { getRouter } from "@storybook/nextjs-vite/navigation.mock";
import { mockCategories, mockProducts } from "@/mocks/pocketbase";
import ProductsView from "./ProductsView";

// The products page. page.tsx loads the products on the server and passes them in;
// here they come from the fake data (25 products, 20 per page).
const meta = {
  title: "Pages/Products",
  component: ProductsView,
  args: {
    categories: mockCategories,
    items: mockProducts.slice(0, 20),
    totalItems: 25,
    totalPages: 2,
    currentPage: 1,
    selectedCategory: "",
    error: null,
  },
  parameters: {
    layout: "fullscreen",
    nextjs: {
      navigation: { pathname: "/sl/products", query: {} },
    },
  },
} satisfies Meta<typeof ProductsView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByText(/Testni izdelek/)).toHaveLength(20);

    // Clicking page 2 puts it in the URL (the URL is what loads the products)
    await userEvent.click(canvas.getByRole("button", { name: "Stran 2" }));
    await expect(getRouter().push).toHaveBeenCalledWith("/sl/products?page=2", {
      scroll: false,
    });
  },
};

// /sl/products?page=2: the last 5 products
export const SecondPage: Story = {
  args: {
    items: mockProducts.slice(20),
    currentPage: 2,
  },
  parameters: {
    nextjs: {
      navigation: { pathname: "/sl/products", query: { page: "2" } },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText(/Testni izdelek/)).toHaveLength(5);
    await expect(canvas.getByRole("button", { name: "Stran 2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

// /sl/products?category=zivali: only the animals (products 4, 11, 18 and 25)
export const FilteredByCategory: Story = {
  args: {
    items: mockProducts.filter((product) => product.category === "cat_zivali"),
    totalItems: 4,
    totalPages: 1,
    selectedCategory: "zivali",
  },
  parameters: {
    nextjs: {
      navigation: { pathname: "/sl/products", query: { category: "zivali" } },
    },
  },
  play: async ({ canvas, userEvent }) => {
    // A new category always starts again on page 1
    const [mobileButton] = canvas.getAllByRole("button", { name: "Fontane" });
    await userEvent.click(mobileButton);
    await expect(getRouter().push).toHaveBeenCalledWith("/sl/products?category=fontane", {
      scroll: false,
    });
  },
};

export const English: Story = {
  globals: {
    language: "en",
  },
  parameters: {
    nextjs: {
      navigation: { pathname: "/en/products", query: {} },
    },
  },
};

export const NoProducts: Story = {
  args: {
    items: [],
    totalItems: 0,
    totalPages: 0,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("V tej kategoriji trenutno ni izdelkov")).toBeInTheDocument();
  },
};

// PocketBase is down: an error message instead of products
export const ServerError: Story = {
  args: {
    categories: [],
    items: [],
    totalItems: 0,
    totalPages: 0,
    error: "productsLoad",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Napaka pri nalaganju/)).toBeInTheDocument();
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

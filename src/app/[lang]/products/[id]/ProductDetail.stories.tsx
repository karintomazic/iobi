import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import ProductDetail from "./ProductDetail";
import { mockCategories, mockProducts } from "@/mocks/pocketbase";

// mockProducts[2] has a number, price, size and weight; mockProducts[0] only has a number.
// The page loads the product with its category ("expand"), so the stories add it too.
const withDetails = { ...mockProducts[2], expand: { category: mockCategories[2] } };
const withoutDetails = { ...mockProducts[0], expand: { category: mockCategories[0] } };
const withoutCode = { ...withoutDetails, code: 0 };

const meta = {
  title: "Pages/Product",
  component: ProductDetail,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    product: withDetails,
  },
} satisfies Meta<typeof ProductDetail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent("Testni izdelek 3");
    await expect(canvas.getByText("40 x 30 cm")).toBeInTheDocument();
    await expect(canvas.getByText("0003")).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Povpraševanje" })).toHaveAttribute(
      "href",
      expect.stringContaining(encodeURIComponent("Testni izdelek 3 - Šifra: 0003")),
    );

    // The back link goes to the product's category
    await expect(canvas.getByRole("link", { name: /Palčki/ })).toHaveAttribute(
      "href",
      "/sl/products?category=palcki",
    );
  },
};

export const WithoutDetails: Story = {
  args: {
    product: withoutDetails,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Cena")).not.toBeInTheDocument();
    await expect(canvas.queryByText("Velikost")).not.toBeInTheDocument();
  },
};

// Products the client hasn't numbered yet show no "Šifra" at all
export const WithoutCode: Story = {
  args: {
    product: withoutCode,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Šifra")).not.toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Povpraševanje" })).toHaveAttribute(
      "href",
      expect.stringMatching(/subject=Testni%20izdelek%201$/),
    );
  },
};

export const English: Story = {
  globals: { language: "en" },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import ProductPagination from "./ProductPagination";

const meta = {
  title: "Products/ProductPagination",
  component: ProductPagination,
  args: {
    currentPage: 1,
    totalPages: 5,
    onPageChange: fn(),
  },
} satisfies Meta<typeof ProductPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {
  play: async ({ args, canvas, userEvent }) => {
    // Screen readers hear "Stran 1" and that it's the current page
    await expect(canvas.getByRole("button", { name: "Stran 1" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(canvas.getByRole("button", { name: "Stran 2" })).not.toHaveAttribute(
      "aria-current",
    );
    await expect(canvas.getByRole("navigation", { name: "Strani" })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "Stran 3" }));
    await expect(args.onPageChange).toHaveBeenCalledWith(3);
  },
};

export const MiddlePage: Story = {
  args: {
    currentPage: 3,
  },
};

export const LastPage: Story = {
  args: {
    currentPage: 5,
  },
};

// With only one page, there's nothing to show
export const OnePage: Story = {
  args: {
    totalPages: 1,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

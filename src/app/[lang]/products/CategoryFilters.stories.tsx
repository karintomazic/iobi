import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { mockCategories } from "@/mocks/pocketbase";
import CategoryFilters from "./CategoryFilters";

const meta = {
  title: "Products/CategoryFilters",
  component: CategoryFilters,
  args: {
    categories: mockCategories,
    selectedCategory: "",
    onCategoryChange: fn(),
  },
} satisfies Meta<typeof CategoryFilters>;

export default meta;
type Story = StoryObj<typeof meta>;

// The buttons above the products on a phone
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Živali" }));
    await expect(args.onCategoryChange).toHaveBeenCalledWith("zivali");
  },
};

// Clicking the selected category again turns the filter off
export const Selected: Story = {
  args: {
    selectedCategory: "zivali",
  },
  play: async ({ args, canvas, userEvent }) => {
    // Screen readers hear which one is selected, not only the colour shows it
    await expect(canvas.getByRole("button", { name: "Živali" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(canvas.getByRole("button", { name: "Fontane" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Živali" }));
    await expect(args.onCategoryChange).toHaveBeenCalledWith("");
  },
};

// The list on the left on a computer screen
export const Sidebar: Story = {
  args: {
    sidebar: true,
    selectedCategory: "fontane",
  },
  decorators: [
    (Story) => (
      <div className="w-44">
        <Story />
      </div>
    ),
  ],
};

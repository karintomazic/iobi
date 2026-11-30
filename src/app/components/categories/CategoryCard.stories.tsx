import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import CategoryCard from "./CategoryCard";

const meta = {
  title: "Home/Categories/CategoryCard",
  component: CategoryCard,
  args: {
    src: "/img/category-2.jpg",
    alt: "Betonska fontana s koritom",
    overlayText: "Fontane",
    description: "Okrasne vodne fontane za vrt",
    href: "/sl/products?category=fontane",
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CategoryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutDescription: Story = {
  args: {
    description: undefined,
  },
};

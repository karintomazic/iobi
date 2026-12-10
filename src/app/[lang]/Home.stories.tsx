import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import Navigation from "@/app/components/navigation/Navigation";
import { mockProducts } from "@/mocks/pocketbase";
import HomeContent from "@/app/components/HomeContent";

// The whole homepage with the header, like [lang]/layout.tsx shows it. The featured
// products are passed in, like page.tsx does after loading them on the server.
const meta = {
  title: "Pages/Home",
  component: HomeContent,
  args: {
    featured: mockProducts.filter((product) => product.featured).slice(0, 4),
  },
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <>
        <Navigation />
        <div className="pt-19">
          <Story />
        </div>
      </>
    ),
  ],
} satisfies Meta<typeof HomeContent>;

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

export const German: Story = {
  globals: {
    language: "de",
  },
};

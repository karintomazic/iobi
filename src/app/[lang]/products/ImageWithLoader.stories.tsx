import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { Gallery } from "react-photoswipe-gallery";
import { mockProducts } from "@/mocks/pocketbase";
import ImageWithLoader from "./ImageWithLoader";

// One product card. On the site it's always inside a <Gallery> (the lightbox).
const meta = {
  title: "Products/ImageWithLoader",
  component: ImageWithLoader,
  decorators: [
    (Story) => (
      <Gallery>
        <div className="max-w-sm">
          <Story />
        </div>
      </Gallery>
    ),
  ],
} satisfies Meta<typeof ImageWithLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

// Test product 3 has a price, size and weight
export const WithDetails: Story = {
  args: {
    item: mockProducts[2],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("45,50 €")).toBeInTheDocument();
    await expect(canvas.getByText("40 x 30 cm")).toBeInTheDocument();
  },
};

// Most real products don't have a price yet: only the name and the button
export const WithoutDetails: Story = {
  args: {
    item: mockProducts[0],
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(/€/)).toBeNull();
  },
};

// The first photo can't load: it shows a message, but the second photo still shows
export const OneBrokenPhoto: Story = {
  args: {
    item: { ...mockProducts[0], product_image: ["missing.jpg", mockProducts[0].product_image[1]] },
  },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("Napaka pri nalaganju slike")).toBeVisible());
    await expect(canvas.getByRole("img", { name: /Slika 2/i })).toBeInTheDocument();
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { contact } from "@/app/data/contact";
import Contact from "./page";

const meta = {
  title: "Pages/Contact",
  component: Contact,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Contact>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // The phone and email come from data/contact.ts
    const phone = canvas.getAllByText(contact.phone)[0];
    await expect(phone.closest("a")).toHaveAttribute("href", contact.phoneLink);
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

// The country and the labels are in the page's language
export const German: Story = {
  globals: {
    language: "de",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("2234 Benedikt, Slowenien")).toBeInTheDocument();
    await expect(canvas.getByText("Öffnungszeiten")).toBeInTheDocument();
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Navigation from "@/app/components/navigation/Navigation";
import Home from "./page";

// The whole homepage with the header, like [lang]/layout.tsx shows it
const meta = {
  title: "Pages/Home",
  component: Home,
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
} satisfies Meta<typeof Home>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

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

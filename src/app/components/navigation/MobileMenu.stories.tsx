import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import MobileMenu from "./MobileMenu";

// The menu panel on its own, already open.
// The Navigation story "MobileMenuOpen" tests opening and closing it.
const meta = {
  title: "Layout/Navigation/MobileMenu",
  component: MobileMenu,
  args: {
    isOpen: true,
    onClose: fn(),
  },
  globals: {
    viewport: { value: "mobile1" },
  },
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import MobileMenuButton from "./MobileMenuButton";

const meta = {
  title: "Layout/Navigation/MobileMenuButton",
  component: MobileMenuButton,
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof MobileMenuButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Odpri meni" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

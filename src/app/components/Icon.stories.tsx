import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";

// Font Awesome icon. Use this instead of FontAwesomeIcon (see Icon.tsx).
const meta = {
  title: "Basics/Icon",
  component: Icon,
  args: {
    icon: faPhone,
    className: "h-6 w-6 text-primary",
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

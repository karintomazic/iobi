import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { faClock, faPhone } from "@fortawesome/free-solid-svg-icons";
import { contact } from "@/app/data/contact";
import ContactCard from "./ContactCard";

const meta = {
  title: "Contact/ContactCard",
  component: ContactCard,
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContactCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// With a link, the whole card is clickable
export const WithLink: Story = {
  args: {
    link: contact.phoneLink,
    icon: faPhone,
    title: "Telefon",
    content: contact.phone,
  },
};

export const WithoutLink: Story = {
  args: {
    icon: faClock,
    title: "Delovni čas",
    content: "Pon - Pet: 08:00 - 17:00",
  },
};

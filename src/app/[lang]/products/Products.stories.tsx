import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { getRouter } from "@storybook/nextjs-vite/navigation.mock";
import { emptyHandlers, errorHandlers, loadingHandlers } from "@/mocks/pocketbase";
import Products from "./page";

// The products page with the fake PocketBase (25 products, 20 per page).
// The category and page come from the URL, set here with `query`.
const meta = {
  title: "Pages/Products",
  component: Products,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      navigation: { pathname: "/sl/products", query: {} },
    },
  },
} satisfies Meta<typeof Products>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    // Page 1 shows the first 20 products
    await waitFor(() => expect(canvas.getAllByText(/Testni izdelek/)).toHaveLength(20));
    await expect(canvas.getByText("Testni izdelek 1")).toBeInTheDocument();

    // Clicking page 2 puts it in the URL (the URL is what loads the products)
    await userEvent.click(canvas.getByRole("button", { name: "Stran 2" }));
    await expect(getRouter().push).toHaveBeenCalledWith("/sl/products?page=2", {
      scroll: false,
    });
  },
};

// /sl/products?page=2: the last 5 products
export const SecondPage: Story = {
  parameters: {
    nextjs: {
      navigation: { pathname: "/sl/products", query: { page: "2" } },
    },
  },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getAllByText(/Testni izdelek/)).toHaveLength(5));
    await expect(canvas.getByText("Testni izdelek 21")).toBeInTheDocument();
  },
};

// /sl/products?category=zivali: only the animals
export const FilteredByCategory: Story = {
  parameters: {
    nextjs: {
      navigation: { pathname: "/sl/products", query: { category: "zivali" } },
    },
  },
  play: async ({ canvas, userEvent }) => {
    // Products 4, 11, 18 and 25 are in "zivali"
    await waitFor(() => expect(canvas.getAllByText(/Testni izdelek/)).toHaveLength(4));
    await expect(canvas.getByText("Testni izdelek 25")).toBeInTheDocument();

    // A new category always starts again on page 1
    const [mobileButton] = canvas.getAllByRole("button", { name: "Fontane" });
    await userEvent.click(mobileButton);
    await expect(getRouter().push).toHaveBeenCalledWith("/sl/products?category=fontane", {
      scroll: false,
    });
  },
};

export const English: Story = {
  globals: {
    language: "en",
  },
  parameters: {
    nextjs: {
      navigation: { pathname: "/en/products", query: {} },
    },
  },
};

export const Loading: Story = {
  parameters: {
    msw: { handlers: { pocketbase: loadingHandlers } },
  },
};

export const NoProducts: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("V tej kategoriji trenutno ni izdelkov"),
    ).toBeInTheDocument();
  },
};

// PocketBase is down: an error message instead of products
export const ServerError: Story = {
  parameters: {
    msw: { handlers: { pocketbase: errorHandlers } },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText(/Napaka pri nalaganju/)).toBeInTheDocument();
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";
import { demoProducts } from "../src/mocks/products";
import { useCommerceStore } from "../src/store/commerceStore";
import { addCartLine, getCartSubtotal, getCartQuantity } from "../src/utils/cart";
import { filterProducts } from "../src/utils/search";

vi.mock("../src/components/SpatialPreview", () => ({
  SpatialPreview: () => (
    <div aria-label="Abstract 3D demo preview" role="img">
      Abstract spatial preview
    </div>
  ),
}));

function renderApp(path = "/") {
  window.history.replaceState({}, "", path);
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  useCommerceStore.setState({
    cart: [],
    wishlist: [],
    searchHistory: [],
    priceAlerts: [],
    region: "US",
    language: "en",
    theme: "light",
    courierSpeed: "express",
    promoApplied: false,
    deliveryAddress: null,
    lastDemoCheckout: null,
  });
  localStorage.removeItem("nexora-react-demo");
});

afterEach(() => {
  cleanup();
});

describe("NEXORA React commerce flows", () => {
  it("submits a typed search and shows fixture results", async () => {
    const user = userEvent.setup();
    renderApp("/");

    await user.type(
      await screen.findByRole("searchbox", { name: "Search products" }),
      "running shoes",
    );
    await user.click(screen.getByRole("button", { name: "Search" }));

    expect(
      await screen.findByRole("heading", { name: /matches for “running shoes”/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Nike Vaporfly 3")).toBeInTheDocument();
    expect(useCommerceStore.getState().searchHistory).toContain("running shoes");
  });

  it("filters products by category and handles an empty price range", async () => {
    const user = userEvent.setup();
    renderApp("/predictions");

    await screen.findByRole("heading", { name: "Product discovery" });
    await user.click(screen.getByRole("button", { name: "Footwear" }));
    expect(await screen.findByText("Nike Vaporfly 3")).toBeInTheDocument();
    expect(screen.queryByText("Garmin Venu 3 Slate")).not.toBeInTheDocument();

    await user.clear(screen.getByRole("spinbutton", { name: /maximum demo price/i }));
    await user.type(
      screen.getByRole("spinbutton", { name: /maximum demo price/i }),
      "10",
    );
    expect(
      await screen.findByRole("heading", {
        name: "No demo products match those filters",
      }),
    ).toBeInTheDocument();
  });

  it("adds a fixture to the cart and supports quantity changes", async () => {
    const user = userEvent.setup();
    renderApp("/predictions");

    await screen.findByText("Sony WH-1000XM5 Midnight");
    await user.click(screen.getAllByRole("button", { name: "Add to Cart" })[0]);
    await user.click(
      screen.getByRole("link", { name: "Shopping cart, 1 items" }),
    );

    expect(
      await screen.findByRole("heading", { name: "Your demo cart" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sony WH-1000XM5 Midnight")).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", {
        name: "Increase Sony WH-1000XM5 Midnight quantity",
      }),
    );
    expect(screen.getByLabelText("2 in cart")).toBeInTheDocument();
  });

  it("saves a wishlist item and renders the 3D demo product route", async () => {
    const user = userEvent.setup();
    renderApp("/product/sony");

    expect(
      await screen.findByRole("heading", {
        name: "Sony WH-1000XM5 Midnight",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/abstract spatial visualization/i),
    ).toBeInTheDocument();
    const wishlistButton = screen.getByRole("button", {
      name: "Add to Wishlist",
    });
    await user.click(wishlistButton);
    expect(wishlistButton).toHaveAttribute("aria-pressed", "true");
    expect(useCommerceStore.getState().wishlist).toContain("sony");
  });

  it("previews checkout without clearing the cart or claiming an order", async () => {
    const user = userEvent.setup();
    useCommerceStore.setState({ cart: [{ productId: "sony", quantity: 1 }] });
    renderApp("/cart");

    await screen.findByRole("heading", { name: "Your demo cart" });
    await screen.findByText("Sony WH-1000XM5 Midnight");
    await user.click(
      within(screen.getByRole("region", { name: "Delivery address" })).getByRole(
        "button",
        { name: "Add" },
      ),
    );
    await user.type(screen.getByLabelText("Name"), "Demo Customer");
    await user.type(screen.getByLabelText("Street"), "Demo Street");
    await user.type(screen.getByLabelText("City"), "Demo City");
    await user.click(screen.getByRole("button", { name: "Save locally" }));
    await user.click(
      screen.getByRole("button", { name: "Continue to demo preview" }),
    );

    expect(
      await screen.findByRole("heading", { name: "Demo checkout preview ready" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/This is not an order confirmation/i),
    ).toBeInTheDocument();
    expect(useCommerceStore.getState().cart).toEqual([
      { productId: "sony", quantity: 1 },
    ]);
  });
});

describe("fixture and cart utilities", () => {
  it("filters fixtures case-insensitively and sorts by price", () => {
    const result = filterProducts(demoProducts, {
      query: "USB-C",
      category: "all",
      maxPrice: null,
      sort: "price-low",
    });
    expect(result.map((product) => product.id)).toEqual(["xiaomi"]);
  });

  it("adds, aggregates, and totals cart quantities from fixture data", () => {
    const one = addCartLine([], "sony");
    const two = addCartLine(one, "sony", 2);
    expect(getCartQuantity(two)).toBe(3);
    expect(getCartSubtotal(two, demoProducts)).toBe(1044);
  });

  it("keeps the UI route interactive when an unknown product is requested", async () => {
    renderApp("/product/not-a-fixture");
    await waitFor(() =>
      expect(
        screen.getByRole("alert"),
      ).toHaveTextContent(/not in the local demo catalog/i),
    );
  });
});

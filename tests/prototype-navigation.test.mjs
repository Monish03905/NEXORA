import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const screens = [
  "/voice_ai_search_home/code.html",
  "/predicted_product_results/code.html",
  "/3d_product_detail_view/code.html",
  "/cart_express_checkout/code.html",
];
const prototypes = screens.map((screen) => resolve(root, `.${screen}`));

test("the React routes and production build retain all original prototypes", () => {
  const app = readFileSync(resolve(root, "src/App.tsx"), "utf8");
  const viteConfig = readFileSync(resolve(root, "vite.config.ts"), "utf8");

  for (const route of ['index', 'path="predictions"', 'path="product/:productId"', 'path="cart"']) {
    assert.ok(app.includes(route), `React routes are missing ${route}`);
  }
  for (const screen of screens) {
    assert.ok(viteConfig.includes(screen.slice(1)), `build inputs are missing ${screen}`);
    assert.ok(existsSync(resolve(root, `.${screen}`)), `${screen} does not exist`);
  }
});

test("prototype cross-screen destinations resolve to retained pages", () => {
  const routePattern =
    /\.\.\/(?:voice_ai_search_home|predicted_product_results|3d_product_detail_view|cart_express_checkout)\/code\.html/g;
  const staleRoutePattern =
    /\.\.\/(?:voice-search-home\/VoiceSearchHome|predicted-results\/PredictedResults|product-detail-3d\/ProductDetail3D|cart-checkout\/CartCheckout)\.html/;

  for (const prototype of prototypes) {
    const source = readFileSync(prototype, "utf8");
    const destinations = source.match(routePattern) ?? [];

    assert.ok(destinations.length > 0, `${prototype} has no prototype navigation`);
    assert.doesNotMatch(source, staleRoutePattern, `${prototype} has an outdated route`);

    for (const destination of destinations) {
      assert.ok(
        existsSync(resolve(dirname(prototype), destination)),
        `${prototype} links to missing page ${destination}`,
      );
    }
  }
});

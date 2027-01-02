import { describe, expect, it } from "vitest";
import { PRODUCT_NAME } from "./brand";

describe("brand constants", () => {
  it("sets the product name to 但问智测", () => {
    expect(PRODUCT_NAME).toBe("但问智测");
  });
});

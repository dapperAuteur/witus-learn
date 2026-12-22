import { describe, expect, it } from "vitest";
import { deliverySignature, signParams, signedDeliveryUrl, verifyUploadResponse } from "@/lib/cloudinary-signing";

// Every expected value below is a worked example printed in Cloudinary's documentation (read 2026-12-22), all with
// the documentation's example secret "abcd". If one of these fails, the code is wrong, not the vector.
const SECRET = "abcd";

describe("signParams (https://cloudinary.com/documentation/authentication_signatures)", () => {
  it("signs a timestamp alone", () => {
    expect(signParams({ timestamp: 1315060510 }, SECRET)).toBe("a21ad0f63beb4de2e5575204b79ab90bffb02c10");
  });

  it("sorts the parameters by name and joins them with &", () => {
    expect(
      signParams(
        { timestamp: 1315060510, public_id: "sample_image", eager: "w_400,h_300,c_pad|w_260,h_200,c_crop" },
        SECRET,
      ),
    ).toBe("bfd09f95f331f558cbd1320e67aa8d488770583e");
  });

  it("leaves out file, cloud_name, resource_type and api_key, and empty values", () => {
    expect(
      signParams(
        { timestamp: 1315060510, api_key: "123", cloud_name: "demo", resource_type: "video", file: "x", type: "" },
        SECRET,
      ),
    ).toBe("a21ad0f63beb4de2e5575204b79ab90bffb02c10");
  });
});

// Cloudinary's printed response example (b4ad47fb...) does not match its own input (sha1 of
// "public_id=sample&version=1315060510abcd" is 912d90b6...), so these two values are computed here, not copied.
// What a real upload sends is checked by `pnpm check:cloudinary-private`.
describe("verifyUploadResponse (https://cloudinary.com/documentation/response_signatures)", () => {
  const hex = "912d90b6fe28aa6820cf928bc440a65a0f36e002";
  const base64url = Buffer.from(hex, "hex").toString("base64url");

  it("accepts the signature for public_id and version, in hex or URL-safe base64", () => {
    expect(verifyUploadResponse({ publicId: "sample", version: 1315060510, signature: hex }, SECRET)).toBe(true);
    expect(verifyUploadResponse({ publicId: "sample", version: "1315060510", signature: hex.toUpperCase() }, SECRET)).toBe(true);
    expect(verifyUploadResponse({ publicId: "sample", version: 1315060510, signature: base64url }, SECRET)).toBe(true);
  });

  it("refuses a signature for another file, another version or another secret", () => {
    expect(verifyUploadResponse({ publicId: "other", version: 1315060510, signature: hex }, SECRET)).toBe(false);
    expect(verifyUploadResponse({ publicId: "sample", version: 1315060511, signature: hex }, SECRET)).toBe(false);
    expect(verifyUploadResponse({ publicId: "sample", version: 1315060510, signature: hex }, "wxyz")).toBe(false);
    expect(verifyUploadResponse({ publicId: "sample", version: 1315060510, signature: "short" }, SECRET)).toBe(false);
    expect(verifyUploadResponse({ publicId: "sample", version: 1315060510, signature: "b4ad47fb4e25c7bf5f92a20089f9db59bc302313" }, SECRET)).toBe(false);
  });
});

describe("signed delivery URLs (https://cloudinary.com/documentation/delivery_url_signatures)", () => {
  it("hashes everything after the signature component", () => {
    expect(deliverySignature("c_fill,w_300,h_250/e_grayscale/sample-authenticated.png", SECRET)).toBe("s--iDy_JeBq--");
  });

  it("builds the documentation's example URL", () => {
    expect(
      signedDeliveryUrl(
        {
          cloudName: "demo",
          resourceType: "image",
          publicId: "sample-authenticated",
          format: "png",
          transformation: "c_fill,w_300,h_250/e_grayscale",
        },
        SECRET,
      ),
    ).toBe(
      "https://res.cloudinary.com/demo/image/authenticated/s--iDy_JeBq--/c_fill,w_300,h_250/e_grayscale/sample-authenticated.png",
    );
  });

  it("puts a folder path after the signature, untransformed", () => {
    const url = signedDeliveryUrl({ cloudName: "demo", resourceType: "video", publicId: "a/b/c", format: "webm" }, SECRET);
    expect(url).toMatch(/^https:\/\/res\.cloudinary\.com\/demo\/video\/authenticated\/s--[A-Za-z0-9_-]{8}--\/a\/b\/c\.webm$/);
  });
});

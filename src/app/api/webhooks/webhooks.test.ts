import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { POST as cinetpay } from "./cinetpay/route";
import { POST as mixx } from "./mixx/route";
import { POST as paygate } from "./paygate/route";

describe("payment webhooks", () => {
  it("rejects CinetPay notifications with missing required fields", async () => {
    const originalSecret = process.env.CINETPAY_WEBHOOK_SECRET;
    process.env.CINETPAY_WEBHOOK_SECRET = "";

    try {
      const request = new NextRequest("http://localhost/api/webhooks/cinetpay", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({}),
      });
      const response = await cinetpay(request);

      expect(response.status).toBe(400);
      await expect(response.json()).resolves.toEqual({ error: "Missing required fields" });
    } finally {
      if (originalSecret === undefined) {
        delete process.env.CINETPAY_WEBHOOK_SECRET;
      } else {
        process.env.CINETPAY_WEBHOOK_SECRET = originalSecret;
      }
    }
  });

  it.each([
    ["Mixx", mixx, "Mixx"],
    ["PayGate", paygate, "PayGate"],
  ])("%s stays disabled until signature verification is implemented", async (_, post, provider) => {
    const response = await post();

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      error: `${provider} webhooks are disabled until signature verification is implemented.`,
    });
  });
});

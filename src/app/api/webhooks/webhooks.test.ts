import { describe, expect, it } from "vitest";
import { POST as cinetpay } from "./cinetpay/route";
import { POST as mixx } from "./mixx/route";
import { POST as paygate } from "./paygate/route";

describe("payment webhooks", () => {
  it.each([
    ["CinetPay", cinetpay, "CinetPay"],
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

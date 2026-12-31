/**
 * FLEX SHOP — Payment adapter factory
 *
 * Returns the appropriate adapter for a given provider.
 * When real credentials are not available, returns a TestPaymentAdapter
 * that clearly identifies itself as test mode.
 */
import type {
  PaymentAdapter,
  PaymentProviderConfig,
} from "./adapter";
import { TestPaymentAdapter } from "./test-adapter";
import { CinetPayAdapter } from "./cinetpay-adapter";

export function createPaymentAdapter(
  provider: string
): PaymentAdapter {
  const baseConfig: PaymentProviderConfig = {
    provider,
    environment: process.env.NODE_ENV === "production" ? "production" : "sandbox",
    secretKey: process.env[`${provider.toUpperCase()}_SECRET_KEY`],
    webhookSecret: process.env[`${provider.toUpperCase()}_WEBHOOK_SECRET`],
    baseUrl: process.env[`${provider.toUpperCase()}_BASE_URL`],
  };

  switch (provider) {
    case "cinetpay":
      return new CinetPayAdapter(baseConfig);
    case "paygate":
    case "mixx":
    default:
      // No real adapter implemented yet — fall back to test mode
      return new TestPaymentAdapter(baseConfig);
  }
}

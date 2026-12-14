import type { Order } from "@commercelayer/sdk"
import { ENV } from "varlock/env"
import {
  expect,
  expectPaymentToCoverTheOrder,
  readOrder,
  test,
} from "../fixtures/newPaymentsPage"

/**
 * An order that offers one payment setting opens with it selected, as the older
 * model does with `autoSelectSinglePaymentMethod`.
 *
 * The default market offers several settings, so these tests mint their order
 * in the market named by `PAYMENT_SETTINGS_SINGLE_MARKET_CODE`, kept for them
 * with a Stripe setting only. It sells to the same country as the default
 * market. Adding a second setting to it would turn the selection off and fail
 * these tests. Without the variable the tests skip.
 */
const SINGLE_SETTING_MARKET_CODE = ENV.PAYMENT_SETTINGS_SINGLE_MARKET_CODE
const COUNTRY_CODE = ENV.PAYMENT_SETTINGS_COUNTRY_CODE

/** The order's payment sessions for a payment method, gift cards aside. */
function methodSessions(order: Order) {
  return (order.payment_sessions ?? []).filter(
    (session) => session.payment_setting?.type !== "payment_setting_gift_cards",
  )
}

test.describe("selecting the only payment setting", {
  tag: "@payment-sessions",
}, () => {
  test.skip(
    !SINGLE_SETTING_MARKET_CODE || !COUNTRY_CODE,
    "no single-setting market in PAYMENT_SETTINGS_SINGLE_MARKET_CODE / PAYMENT_SETTINGS_COUNTRY_CODE",
  )
  test.use({
    orderMarket: {
      code: SINGLE_SETTING_MARKET_CODE ?? "",
      country: COUNTRY_CODE ?? "",
    },
  })

  test("opens the payment step with it selected", async ({
    checkout,
    newPaymentsOrder,
  }) => {
    test.setTimeout(120_000)

    await expect(checkout.paymentSettingRadios).toHaveCount(1)
    await expect(checkout.checkedPaymentSettingRadios).toHaveCount(1, {
      timeout: 30_000,
    })
    await expect(checkout.stripeElement).toBeVisible({ timeout: 30_000 })

    const sessions = methodSessions(await readOrder(newPaymentsOrder))
    expect(sessions).toHaveLength(1)
    expect(sessions[0]?.payment_setting?.type).toBe("payment_setting_stripes")
  })

  // The selection is read back from the order on load. A second one created on
  // every visit would leave a trail of sessions behind.
  test("keeps the one selection across a reload", async ({
    checkout,
    newPaymentsOrder,
  }) => {
    test.setTimeout(120_000)

    await expect(checkout.checkedPaymentSettingRadios).toHaveCount(1, {
      timeout: 30_000,
    })
    await checkout.page.reload()
    await checkout.waitForPaymentStep()
    await expect(checkout.checkedPaymentSettingRadios).toHaveCount(1, {
      timeout: 30_000,
    })
    await expect(checkout.stripeElement).toBeVisible({ timeout: 30_000 })

    expect(methodSessions(await readOrder(newPaymentsOrder))).toHaveLength(1)
  })

  test("pays through the setting it selected", async ({
    checkout,
    newPaymentsOrder,
  }) => {
    test.setTimeout(180_000)

    await checkout.fillStripeCard()
    await checkout.acceptTerms()
    await checkout.placeOrder()

    await expect(checkout.paymentInstrument).toContainText("4242")
    await expectPaymentToCoverTheOrder(newPaymentsOrder, { sessions: 1 })
  })
})

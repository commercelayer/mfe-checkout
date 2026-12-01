import type { Order } from "@commercelayer/sdk"
import {
  expect,
  expectPaymentToCoverTheOrder,
  payPalCredentials,
  readOrder,
  test,
} from "../fixtures/newPaymentsPage"

/**
 * An order that offers one payment setting opens with it selected, as the older
 * model does with `autoSelectSinglePaymentMethod`.
 *
 * The default market offers several settings, so these tests mint their order
 * in one that offers a single setting: the `KR` market of the staging
 * organization, with "PayPal sandbox vault" only. It prices in EUR and ships to
 * Italy, which is the country the fixture script has an address for.
 */
const SINGLE_SETTING_MARKET = { code: "KR", country: "IT" }

/** The one setting that market offers, by its name in the organization. */
const ONLY_SETTING = "PayPal sandbox vault"

function signedInBuyer(): NonNullable<ReturnType<typeof payPalCredentials>> {
  const credentials = payPalCredentials()
  test.skip(
    credentials == null,
    "no PayPal sandbox buyer in PAYMENT_SETTINGS_PAYPAL_*",
  )
  return credentials as NonNullable<typeof credentials>
}

/** The order's payment sessions for a payment method, gift cards aside. */
function methodSessions(order: Order) {
  return (order.payment_sessions ?? []).filter(
    (session) => session.payment_setting?.type !== "payment_setting_gift_cards",
  )
}

test.describe("selecting the only payment setting", {
  tag: "@payment-sessions",
}, () => {
  test.use({ orderMarket: SINGLE_SETTING_MARKET })

  test("opens the payment step with it selected", async ({
    checkout,
    newPaymentsOrder,
  }) => {
    test.setTimeout(120_000)

    await expect(checkout.paymentSettingRadios).toHaveCount(1)
    await expect(
      checkout
        .paymentSetting(ONLY_SETTING)
        .locator("input[name^=payment-setting-]"),
    ).toBeChecked({ timeout: 30_000 })
    await expect(checkout.payPalSettingButton).toBeVisible({ timeout: 30_000 })

    const sessions = methodSessions(await readOrder(newPaymentsOrder))
    expect(sessions).toHaveLength(1)
    expect(sessions[0]?.payment_setting?.type).toBe("payment_setting_paypals")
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
    await expect(checkout.payPalSettingButton).toBeVisible({ timeout: 30_000 })

    expect(methodSessions(await readOrder(newPaymentsOrder))).toHaveLength(1)
  })

  test("pays through the setting it selected", async ({
    checkout,
    newPaymentsOrder,
  }) => {
    test.setTimeout(240_000)
    const credentials = signedInBuyer()

    await expect(checkout.payPalSettingButton).toBeVisible({ timeout: 30_000 })
    await checkout.acceptTerms()
    await checkout.payWithPayPal(credentials, checkout.payPalSettingButton)
    await checkout.expectPlaced()

    await expectPaymentToCoverTheOrder(newPaymentsOrder, { sessions: 1 })
  })
})

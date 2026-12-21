import { expect, test } from "../fixtures/tokenizedPage"
import { uniqueCustomerEmail } from "../utils/customers"

// MB Way answers `_authorize` with Pending + an `await` action, also in the
// test org: the shopper confirms in the MB Way app and the AUTHORISATION
// webhook settles the payment later. The checkout must place the order right
// away (core moves it to placed + unpaid) instead of leaving the shopper on the
// Drop-in's waiting screen, where closing the tab left the order editable.
//
// Digital SKU on purpose: Adyen offers MB Way only for a Portuguese order, and
// the EU market has no shipping method to Portugal.
const ptAddress = {
  first_name: "Ana",
  last_name: "Silva",
  line_1: "Rua Augusta 1",
  city: "Lisboa",
  country_code: "PT",
  state_code: "LI",
  zip_code: "1100-048",
  phone: "+351234567890",
  billing_info: "123456789",
}

test.describe("guest with Adyen and MB Way", () => {
  const customerEmail = uniqueCustomerEmail()

  test.use({
    defaultParams: {
      order: "with-items",
      market: "EU",
      orderAttributes: {
        customer_email: customerEmail,
      },
      lineItemsAttributes: [{ sku_code: "NFTEBOOK", quantity: 1 }],
      addresses: {
        billingAddress: ptAddress,
        sameShippingAddress: true,
      },
    },
  })

  test("places the order while MB Way waits for the shopper", async ({
    checkoutPage,
  }) => {
    await checkoutPage.checkOrderSummary("Order Summary")
    await checkoutPage.checkStep("Payment", "open")

    await checkoutPage.selectPayment("adyen")

    const page = checkoutPage.page
    await page.getByRole("radio", { name: /MB WAY/i }).click()
    await page.getByRole("textbox", { name: "Mobile number" }).fill("234567890")

    // The real gateway answer, so a change on Adyen's side shows up as a clear
    // assertion rather than as a confusing timeout on the thank-you page.
    const paymentResponses: Array<Record<string, unknown>> = []
    page.on("response", async (res) => {
      if (
        !/\/api\/(?:[\w-]+\/)?adyen_payments\//.test(res.url()) ||
        res.request().method() !== "PATCH"
      )
        return
      const body = await res.json().catch(() => null)
      const paymentResponse = body?.data?.attributes?.payment_response
      if (paymentResponse?.resultCode != null)
        paymentResponses.push(paymentResponse)
    })

    await page.getByTestId("save-payment-button").click()

    await expect
      .poll(() => paymentResponses.length, { timeout: 30_000 })
      .toBeGreaterThan(0)
    expect(paymentResponses.at(-1)).toMatchObject({
      resultCode: "Pending",
      action: { type: "await", paymentMethodType: "mbway" },
    })

    await expect(page.getByText("Thank you for your order!")).toBeVisible({
      timeout: 30_000,
    })
  })
})

import { expect, type Frame, type Locator, type Page } from "@playwright/test"
import { ENV } from "varlock/env"

/**
 * Page object for the payment step of an order on the `payment_sessions` model.
 *
 * Deliberately not part of `CheckoutPage`. That one is built around the
 * `payment_source` model — `selectPayment("stripe")`, `setPayment()`,
 * `save("Payment")` — and this model has none of those moves: the settings are
 * a radio group, gift cards are additive rather than one of the alternatives,
 * and there is a single place button instead of a per-step save. The two
 * library trees are separate on purpose (see CLAUDE.md); keeping the page
 * objects separate keeps that boundary visible.
 *
 * Every selector here is a `data-testid` this application sets itself, in
 * `components/composite/StepPayment/CheckoutPaymentSessions.tsx` and
 * `StepPlaceOrder/index.tsx` — the library ships none. So the contract these
 * tests lean on lives in the same repository as the tests, and a rename breaks
 * both at once rather than silently.
 */
/**
 * Adyen's test card for the 3D Secure 2 **challenge** flow.
 *
 * Chosen over a frictionless one on purpose: the challenge is what the shopper
 * can fail, and failing it is the branch these tests exist for.
 *
 * https://docs.adyen.com/development-resources/test-cards-and-credentials/test-card-numbers
 */
export const ADYEN_3DS_CARD = {
  number: "4166676667666746",
  exp: "0330",
  cvc: "737",
}

/** The word Adyen's test challenge page accepts. Anything else is refused. */
export const ADYEN_3DS_PASSWORD = "password"

/**
 * Klarna's playground shopper. Any US number works and no SMS is sent; any
 * six-digit code is accepted except 999999, which the playground turns into an
 * error.
 */
export const KLARNA_PLAYGROUND_PHONE = "3106683312"
export const KLARNA_PLAYGROUND_CODE = "123456"

/**
 * Stripe's test card that authorizes without a challenge.
 *
 * The frictionless one on purpose: what this suite is proving is the chain from
 * `confirmPayment` through `requires_capture` to a placed order. Stripe's 3DS
 * card is `4000002500003155`, for when that branch gets its own test.
 *
 * https://docs.stripe.com/testing
 */
export const STRIPE_CARD = {
  number: "4242424242424242",
  exp: "1234",
  cvc: "123",
  zip: "10001",
}

/**
 * Checkout.com's sandbox Visa. With 3DS on the session, Checkout.com's
 * simulator challenges it inside the page, and answers to
 * `CHECKOUT_COM_3DS_PASSWORD`. Either way the shopper then comes back through
 * the session's `success_url` or `failure_url`, so every payment on this card
 * exercises the return path.
 *
 * https://www.checkout.com/docs/developer-resources/testing
 */
export const CHECKOUT_COM_CARD = {
  name: "John Doe",
  number: "4242424242424242",
  exp: "1230",
  cvc: "100",
}
export const CHECKOUT_COM_3DS_PASSWORD = "Checkout1!"

/**
 * Braintree's sandbox cards, by what 3D Secure does with them.
 *
 * Two of them, because Braintree's sandbox refuses the same card for the same
 * amount within a short window (`GATEWAY_REJECTED`, its duplicate check) — and
 * every order these tests mint costs the same. The challenge card also covers
 * the split test, whose amount is smaller.
 *
 * Note what does **not** work for a refusal here: the `fake-…-declined` nonces.
 * Commerce Layer authorizes through Braintree's GraphQL API, which charges them
 * like any other card. The sandbox declines on the *amount* instead —
 * 2000.00–2999.99 is a processor decline.
 *
 * https://developer.paypal.com/braintree/docs/guides/3d-secure/testing-go-live
 */
export const BRAINTREE_CHALLENGE_CARD = {
  number: "4000000000001091",
  exp: "1230",
  cvv: "123",
}
export const BRAINTREE_FRICTIONLESS_CARD = {
  number: "4000000000001000",
  exp: "1230",
  cvv: "123",
}

/** The one-time code Cardinal's sandbox challenge accepts. */
export const BRAINTREE_3DS_CODE = "1234"

export interface PayPalCredentials {
  email: string
  password: string
}

/**
 * The PayPal **sandbox buyer** these tests log in as, or `null`.
 *
 * `PAYMENT_SETTINGS_PAYPAL_*` and deliberately **not** `E2E_PAYPAL_*`. A
 * PayPal sandbox buyer is only good against the PayPal business sandbox account
 * that the Adyen merchant account is linked to, and that link is per merchant
 * account — so the buyer that works for the `payment_source` suite's PayPal is
 * not necessarily accepted here, even in the same organization. Sharing the
 * variable produced exactly one confusing failure:
 * PayPal approves the payment, because the buyer is a perfectly valid PayPal
 * account, and Adyen then answers `Refused`.
 *
 * Returned as `null` rather than thrown so a test can skip with a reason — a
 * missing sandbox buyer is an environment that cannot run the test, not a
 * checkout that is broken, and failing the two the same way hides real
 * regressions behind a setup problem.
 *
 * Braintree's PayPal tests log in with the same buyer: Braintree's sandbox is
 * linked to the same PayPal business sandbox account.
 */
export function payPalCredentials(): PayPalCredentials | null {
  const email = ENV.PAYMENT_SETTINGS_PAYPAL_EMAIL
  const password = ENV.PAYMENT_SETTINGS_PAYPAL_PASSWORD
  if (email == null || password == null) return null
  if (email.length === 0 || password.length === 0) return null
  return { email, password }
}

/**
 * Type into one of Checkout.com's fields, and type again what it dropped.
 *
 * The card number has come out short — three digits of sixteen, the form then
 * reporting itself incomplete — while the scheme is being looked up from the
 * first digits. So each field is verified and refilled, cleared first, the way
 * Stripe's are. Compared on digits for the numeric fields, since Checkout.com
 * formats them as they are typed, and as typed for the name.
 */
async function typeCheckoutComField(
  input: Locator,
  value: string,
): Promise<void> {
  await expect(input).toBeVisible({ timeout: 30_000 })
  const numeric = /^[0-9]+$/.test(value)
  const normalize = (text: string): string =>
    numeric ? text.replace(/[^0-9]/g, "") : text.trim()

  for (let attempt = 1; attempt <= 3; attempt++) {
    await input.click()
    if (attempt > 1) {
      await input.press("ControlOrMeta+a")
      await input.press("Backspace")
    }
    await input.pressSequentially(value, { delay: 30 })
    if (normalize(await input.inputValue()) === normalize(value)) return
  }
  throw new Error(
    `Checkout.com's field kept "${await input.inputValue()}" instead of "${value}"`,
  )
}

/**
 * Type into one of Stripe's fields, and put back what Link takes away.
 *
 * Stripe's Link expands an inline sign-up — email, mobile, full name — as soon
 * as a card number starts being typed, and **it takes the focus**. The rest of
 * the keystrokes then land in its email box, leaving one digit in the card
 * field and a form that reports itself incomplete. It is not deterministic: how
 * far the typing gets depends on how long Link's iframe has had to wake up, so
 * the same fill passes before a gift card has been applied and fails after.
 *
 * So each field is verified and, if the value came out short, refilled —
 * cleared first, since a truncated attempt is still in there. Bounded, because
 * a field that will not accept a value should fail as itself rather than spin.
 */
/**
 * Wait until an element stops moving.
 *
 * The Drop-in opens a method's row with an animation, and the row's content is
 * visible before the row has finished growing. A click with `force: true`
 * skips Playwright's own stability check, so a click issued in that window
 * lands on whatever has slid under the point by then: for Google Pay, the
 * Klarna row below it.
 */
async function waitUntilStill(locator: Locator): Promise<void> {
  let previous: string | undefined
  await expect
    .poll(
      async () => {
        const box = JSON.stringify(await locator.boundingBox())
        const still = box !== "null" && box === previous
        previous = box
        return still
      },
      { intervals: [100], timeout: 10_000 },
    )
    .toBe(true)
}

async function typeStripeField(input: Locator, value: string): Promise<void> {
  await expect(input).toBeVisible({ timeout: 30_000 })
  const digits = (text: string): string => text.replace(/[^0-9]/g, "")

  for (let attempt = 1; attempt <= 3; attempt++) {
    await input.click()
    if (attempt > 1) {
      // A previous attempt left something behind, and Stripe reformats as you
      // type — so the field is emptied rather than appended to.
      await input.press("ControlOrMeta+a")
      await input.press("Backspace")
    }
    await input.pressSequentially(value, { delay: 20 })
    if (digits(await input.inputValue()) === digits(value)) return
  }

  expect(
    digits(await input.inputValue()),
    `Stripe kept only part of "${value}"`,
  ).toBe(digits(value))
}

export class PaymentSessionsCheckoutPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  /**
   * The "payment step is ready" signal is the gift card box or a payment
   * setting, whichever shows first.
   *
   * The gift card box renders for every order whose market offers gift cards,
   * including one the gift cards have already covered, which is exactly when
   * the settings are gone. A market without a gift card setting has no box, so
   * a setting counts too. Waiting on the step's subtitle instead would tie the
   * fixture to the `en` locale.
   */
  async waitForPaymentStep(): Promise<void> {
    await expect(this.giftCardBox.or(this.paymentSettings).first()).toBeVisible(
      { timeout: 60_000 },
    )
  }

  get giftCardBox(): Locator {
    return this.page.locator("[data-testid=gift-card-sessions]")
  }

  get giftCardToggle(): Locator {
    return this.page.locator("[data-testid=gift-card-toggle]")
  }

  get giftCardInput(): Locator {
    return this.page.locator("[data-testid=gift-card-input]")
  }

  get giftCardApplyButton(): Locator {
    return this.page.locator("[data-testid=gift-card-apply]")
  }

  get giftCardError(): Locator {
    return this.page.locator("[data-testid=gift-card-error]")
  }

  get giftCardRows(): Locator {
    return this.page.locator("[data-testid=gift-card-session]")
  }

  giftCardRow(code: string): Locator {
    return this.giftCardRows.filter({ hasText: code })
  }

  get paymentSettings(): Locator {
    return this.page.locator("[data-testid=payment-setting-item]")
  }

  paymentSetting(name: string): Locator {
    return this.paymentSettings.filter({ hasText: name })
  }

  /**
   * Every radio in the setting group. Their `name` carries the setting id, so
   * there is no stable value to match on.
   */
  get paymentSettingRadios(): Locator {
    return this.page.locator("input[name^=payment-setting-]")
  }

  /** Whichever radios are currently selected — at most one, per the model. */
  get checkedPaymentSettingRadios(): Locator {
    return this.page.locator("input[name^=payment-setting-]:checked")
  }

  get termsCheckbox(): Locator {
    return this.page.locator("[data-testid=checkbox-privacy-and-terms]")
  }

  get placeButton(): Locator {
    return this.page.locator("[data-testid=save-payment-button]")
  }

  get orderErrors(): Locator {
    return this.page.locator("[data-testid=errors-container]")
  }

  get totalAmount(): Locator {
    return this.page.locator("[data-testid=total-amount]")
  }

  get giftCardAmount(): Locator {
    return this.page.locator("[data-testid=giftcard-amount]")
  }

  get paymentRecap(): Locator {
    return this.page.locator("[data-testid=payment-recap]")
  }

  /** What was charged, on the thank-you recap: the card or the account. */
  get paymentInstrument(): Locator {
    return this.paymentRecap.locator("[data-testid=payment-instrument]")
  }

  /**
   * A gift card's row on the thank-you recap. Found by the code's last four
   * characters, because that is all the recap shows of it.
   */
  giftCardRecap(code: string): Locator {
    return this.paymentRecap
      .locator("[data-testid=gift-card-recap]")
      .filter({ hasText: code.slice(-4) })
  }

  /**
   * Pick a payment setting and wait until the order has actually stored it.
   *
   * The card is a `<label>`, so one click reaches the radio exactly once
   * wherever it lands. The wait is on the radio rather than on a timeout: the
   * session is created server-side and the library refetches, so the checked
   * state is the first thing that proves the round trip finished.
   */
  async selectPaymentSetting(name: string): Promise<void> {
    const card = this.paymentSetting(name)
    await card.click()
    try {
      // Scoped to the card that was clicked, not `radios.first()`. That worked
      // only while `manual` was the one implemented setting: with a second one
      // rendered, the first radio in the group belongs to whichever setting the
      // order happens to list first, and the assertion fails on a selection
      // that in fact succeeded.
      await expect(card.locator("input[name^=payment-setting-]")).toBeChecked()
    } catch (error) {
      // Selecting writes a session to the order, so a refused selection means
      // the radio stays unchecked and "unexpected value unchecked" is all the
      // failure says. The application renders the reason in its own outlet,
      // because a selection error lives on the setting's context rather than
      // on the order — so read it out and put it in the message. The visible
      // copy is the same for every failure, so the API's reason is read from
      // the attribute the outlet carries it in.
      const reason = await this.page
        .locator("[data-testid=payment-setting-error]")
        .evaluateAll((nodes) =>
          nodes.map((node) => node.getAttribute("data-error-detail") ?? ""),
        )
        .catch(() => [] as string[])
      const said = reason.join(" ").trim()
      if (said.length > 0) {
        throw new Error(`Selecting "${name}" was refused: ${said}`)
      }
      throw error
    }
  }

  /**
   * True when no payment setting is selected — the state after a gift card
   * changes, or after a refused card burnt its Payment Session.
   *
   * Counts the checked radios rather than testing one of them: with more than
   * one setting rendered, "the first is unchecked" is satisfied while another
   * is selected.
   */
  async expectNoPaymentSettingSelected(): Promise<void> {
    await expect(this.checkedPaymentSettingRadios).toHaveCount(0)
  }

  /**
   * Apply a gift card code, whatever state the box is in.
   *
   * The box is either collapsed, or open with the field showing: the field
   * stays, emptied, after a card is applied, for as long as another one can be.
   */
  async applyGiftCard(code: string): Promise<void> {
    if ((await this.giftCardInput.count()) === 0) {
      await this.giftCardToggle.click()
    }
    await expect(
      this.giftCardInput,
      "the gift card field never appeared — is the order already covered?",
    ).toBeVisible()
    await this.giftCardInput.fill(code)
    await expect(this.giftCardApplyButton).toBeEnabled()
    await this.giftCardApplyButton.click()
  }

  /** Apply a code and wait for it to land as an applied card. */
  async applyGiftCardSuccessfully(code: string): Promise<void> {
    await this.applyGiftCard(code)
    await expect(this.giftCardRow(code)).toBeVisible()
  }

  /**
   * Take a gift card off the order.
   *
   * The wait is long because the same control does two different things: an
   * unauthorized card is one `DELETE`, but a charged one is refunded — created
   * `pending`, settled by a background job, and polled for — and the row only
   * goes once the session reads `refunded`.
   */
  async removeGiftCard(code: string): Promise<void> {
    await this.giftCardRow(code)
      .locator("[data-testid=gift-card-remove]")
      .click()
    await expect(this.giftCardRow(code)).toHaveCount(0, { timeout: 30_000 })
  }

  /**
   * The element the Adyen Drop-in mounts into.
   *
   * The class comes from this application — `ADYEN_CONTAINER_CLASS` in
   * `StepPayment/styled.tsx` — because the library renders the container but
   * takes its class as a prop. Every Adyen locator below is scoped to it, so a
   * page that also carries the `payment_source` model's Drop-in cannot be
   * matched by accident.
   */
  get adyenDropin(): Locator {
    return this.page.locator(".adyen-dropin-container")
  }

  /**
   * Stripe's Payment Element, which lives in an iframe Stripe owns.
   *
   * Addressed by the container this application names plus the iframe inside
   * it, rather than by iframe position: the page can carry Adyen's secured
   * fields at the same time.
   */
  get stripeElement(): Locator {
    return this.page.locator(".stripe-elements-container iframe").first()
  }

  /**
   * Fill Stripe's card fields.
   *
   * One iframe for all of them, unlike Adyen's field-per-iframe secured fields,
   * so this is a single frame locator addressed by accessible name. Typed
   * rather than `fill()`ed for the same reason as Adyen's: the Element listens
   * for the events real typing produces.
   */
  async fillStripeCard(card = STRIPE_CARD): Promise<void> {
    await expect(this.stripeElement).toBeVisible({ timeout: 30_000 })
    const frame = this.page
      .frameLocator(".stripe-elements-container iframe")
      .first()

    const fields: Array<[RegExp, string]> = [
      [/card number/i, card.number],
      [/expiration|expiry/i, card.exp],
      [/security code|cvc|cvv/i, card.cvc],
    ]
    for (const [name, value] of fields) {
      await typeStripeField(frame.getByRole("textbox", { name }), value)
    }

    // Some Dashboard configurations ask for a postal code as well; filling it
    // when it is there is cheaper than a test that fails on an incomplete form.
    const zip = frame.getByRole("textbox", { name: /zip|postal/i })
    if ((await zip.count()) > 0) {
      await zip.click()
      await zip.pressSequentially(card.zip, { delay: 20 })
    }

    // Fail here, on the form, rather than later on the thank-you page. An
    // incomplete Element makes `elements.submit()` show its own validation, and
    // the place button then reports nothing — correctly, since the shopper
    // simply has not finished — so a mistyped field is otherwise indis-
    // tinguishable from a payment that never arrived.
    await expect(
      this.page.locator("[data-testid=stripe-state]"),
      "Stripe's Payment Element does not consider the card complete",
    ).toHaveText("ready", { timeout: 15_000 })
  }

  /**
   * Checkout.com's card form, mounted into the container this application
   * names (`CHECKOUT_COM_CONTAINER_CLASS`). Each field is an iframe of
   * Checkout.com's own, marked with a `data-testid` by Checkout.com.
   */
  get checkoutComForm(): Locator {
    return this.page.locator(".checkout-com-card-container")
  }

  /**
   * Checkout.com's Google Pay button, mounted by Checkout.com into the element
   * this application names (`CHECKOUT_COM_GOOGLE_PAY_CLASS`). The button
   * itself is Google's, in an iframe of its own.
   */
  get checkoutComGooglePay(): Locator {
    return this.page.locator(".checkout-com-google-pay-button")
  }

  get checkoutComGooglePayError(): Locator {
    return this.page.locator("[data-testid=checkout-com-google-pay-error]")
  }

  /** Click Google Pay's button, through its wrapper: the button is Google's. */
  async clickCheckoutComGooglePay(): Promise<void> {
    const button = this.checkoutComGooglePay.locator("iframe, button").first()
    await expect(button).toBeVisible({ timeout: 30_000 })
    await button.click()
  }

  /**
   * Open Google Pay's sheet, which is a popup on Google's domain, and return it.
   *
   * Clicked again when no popup comes: Google's button is on the page a moment
   * before it opens anything, and a click in that moment is swallowed without a
   * word — the button takes focus and nothing else happens. A shopper clicks
   * again; so does this.
   */
  async openCheckoutComGooglePaySheet(): Promise<Page> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const popup = this.page
        .context()
        .waitForEvent("page", { timeout: 5_000 })
        .catch(() => null)
      await this.clickCheckoutComGooglePay()
      const opened = await popup
      if (opened != null) return opened
    }
    throw new Error("Google Pay's sheet did not open")
  }

  /**
   * Fill Checkout.com's card form, one iframe per field. Typed rather than
   * `fill()`ed, as the other gateways' fields are: the form listens for the
   * events real typing produces.
   */
  async fillCheckoutComCard(card = CHECKOUT_COM_CARD): Promise<void> {
    const fields: Array<[string, string]> = [
      ["cardholder-name", card.name],
      ["card-number", card.number],
      ["card-expiry-date", card.exp],
      ["card-cvv", card.cvc],
    ]
    for (const [field, value] of fields) {
      await typeCheckoutComField(
        this.checkoutComForm
          .frameLocator(`iframe[data-testid=${field}]`)
          .getByRole("textbox"),
        value,
      )
    }

    // Fail here, on the form, rather than later on the thank-you page: the
    // place button reports nothing for an incomplete form, by design.
    await expect(
      this.page.locator("[data-testid=checkout-com-state]"),
      "Checkout.com's card form does not consider the card complete",
    ).toHaveText("ready", { timeout: 15_000 })
  }

  /**
   * Answer Checkout.com's simulated 3DS challenge.
   *
   * The simulator is the issuer's page inside Checkout.com's modal, and the
   * modal's iframe is out of reach of a frame locator, so the frame is found by
   * its name among the page's frames instead. It allows three attempts before
   * failing the payment, so a test after a failure answers wrongly `attempts`
   * times.
   */
  async submitCheckoutComChallenge(
    password = CHECKOUT_COM_3DS_PASSWORD,
    attempts = 1,
  ): Promise<void> {
    const PASSWORD =
      "input#password, input[name=password], input[type=password]"
    // Checkout.com replaces the frame once it has loaded, so the frame is
    // looked for again on every attempt, as the one that holds the field.
    const findChallenge = async (): Promise<Frame> => {
      let found: Frame | undefined
      await expect
        .poll(
          async () => {
            for (const frame of this.page.frames()) {
              if (frame.isDetached() || frame.name() !== "cko-3ds2-iframe") {
                continue
              }
              const count = await frame
                .locator(PASSWORD)
                .count()
                .catch(() => 0)
              if (count > 0) {
                found = frame
                return true
              }
            }
            return false
          },
          { message: "Checkout.com's 3DS challenge", timeout: 60_000 },
        )
        .toBe(true)
      return found as Frame
    }

    for (let attempt = 1; attempt <= attempts; attempt++) {
      const frame = await findChallenge()
      if (attempt > 1) {
        await expect(
          frame.getByText(`${4 - attempt} attempt(s) remaining`),
        ).toBeVisible({ timeout: 30_000 })
      }
      await frame.locator(PASSWORD).first().fill(password)
      await frame.getByRole("button", { name: /continue/i }).click()
    }
  }

  /**
   * Braintree's Hosted Fields. The containers are this application's —
   * `BRAINTREE_CONTAINER_CLASS` in `StepPayment/styled.tsx` — and each field is
   * an iframe Braintree mounts inside one of them.
   */
  get braintreeForm(): Locator {
    return this.page.locator(".braintree-hosted-fields-container")
  }

  /**
   * PayPal's button for Braintree, rendered by PayPal's SDK into the container
   * this application names (`braintree-paypal-button`). Clicked through the
   * wrapper for the reason Adyen's is: the button lives in PayPal's iframe.
   */
  get braintreePayPalButton(): Locator {
    return this.page.locator(".braintree-paypal-button")
  }

  /**
   * The iframe that holds PayPal's real button. PayPal's SDK mounts three in
   * the container — a prerender placeholder, the button itself and a
   * close-detection frame — so a bare `iframe` matches all of them.
   */
  get braintreePayPalFrame(): Locator {
    return this.braintreePayPalButton.locator("iframe.component-frame")
  }

  /**
   * PayPal's real button, inside `braintreePayPalFrame`.
   *
   * Wait for this one, not the frame, before clicking `braintreePayPalButton`.
   * The frame turns visible a moment before PayPal mounts the button in it,
   * and a click that lands in between opens no popup.
   */
  get braintreePayPalInnerButton(): Locator {
    return this.braintreePayPalFrame
      .contentFrame()
      .locator("[role=link], [role=button]")
      .first()
  }

  /** What Braintree's PayPal reports about itself — the terms gate, a gift card. */
  get braintreePayPalError(): Locator {
    return this.page.locator("[data-testid=braintree-paypal-setting-error]")
  }

  /** What the Braintree form reports about itself, before or after a click. */
  get braintreeError(): Locator {
    return this.page.locator("[data-testid=braintree-setting-error]")
  }

  /**
   * One Hosted Field's input. Each frame also carries hidden autofill inputs,
   * so the visible one is picked by the name Braintree tags it with.
   */
  private braintreeField(field: string): Locator {
    return this.page
      .frameLocator(`iframe[name="braintree-hosted-field-${field}"]`)
      .locator(`input[data-braintree-name="${field}"]`)
  }

  /**
   * Fill Braintree's card fields, retyping any that did not take.
   *
   * Keystrokes into a cross-origin iframe can be dropped under load, leaving a
   * partial value that surfaces much later as an incomplete form. Braintree
   * marks the container it mounted a field in with
   * `braintree-hosted-fields-valid`, so that is what each field waits for.
   */
  async fillBraintreeCard(card = BRAINTREE_CHALLENGE_CARD): Promise<void> {
    await expect(
      this.page.locator('iframe[name="braintree-hosted-field-number"]'),
    ).toBeVisible({ timeout: 30_000 })
    const fields: Array<[string, string]> = [
      ["number", card.number],
      ["expirationDate", card.exp],
      ["cvv", card.cvv],
    ]
    for (const [field, value] of fields) {
      const container = this.page.locator(
        `div:has(> iframe[name="braintree-hosted-field-${field}"])`,
      )
      const input = this.braintreeField(field)
      for (let attempt = 1; attempt <= 3; attempt++) {
        await input.click()
        await input.fill("")
        await input.pressSequentially(value, { delay: 30 })
        try {
          await expect(container).toHaveClass(/braintree-hosted-fields-valid/, {
            timeout: 3_000,
          })
          break
        } catch (error) {
          if (attempt === 3) throw error
        }
      }
    }

    // Fail here, on the form, rather than on the thank-you page — for the
    // reason the Stripe helper gives.
    await expect(
      this.page.locator("[data-testid=braintree-state]"),
      "Braintree's Hosted Fields do not consider the card complete",
    ).toHaveText("ready", { timeout: 15_000 })
  }

  /**
   * Complete the sandbox issuer's 3DS challenge, which Cardinal mounts in a
   * modal iframe of its own on top of the checkout.
   */
  async completeBraintreeChallenge(code = BRAINTREE_3DS_CODE): Promise<void> {
    const challenge = this.page.frameLocator("#Cardinal-CCA-IFrame")
    const input = challenge.getByPlaceholder("Enter Code Here")
    await expect(input).toBeVisible({ timeout: 30_000 })
    await input.fill(code)
    await challenge.getByRole("button", { name: "SUBMIT" }).click()
  }

  /** A Drop-in that could not load says so here; a refusal is an order error. */
  get adyenError(): Locator {
    return this.page.locator("[data-testid=adyen-setting-error]")
  }

  /**
   * One of Adyen's PCI secured fields, which each live in their own iframe.
   *
   * Addressed by field class and accessible label rather than by iframe
   * position. `iframe >> nth=0` is what the `payment_source` fixture does, and
   * it breaks the moment anything else on the page frames something.
   *
   * Scoped to the method the shopper has open. A signed-in customer's Drop-in
   * keeps every stored card's form mounted while collapsed, each with its own
   * security code, so an unscoped locator matches more than one field.
   */
  private adyenField(
    field: "cardNumber" | "expiryDate" | "securityCode",
    label: string,
  ): Locator {
    return this.page
      .frameLocator(
        `.adyen-dropin-container .adyen-checkout__payment-method--selected .adyen-checkout__field--${field} iframe`,
      )
      .getByRole("textbox", { name: label })
  }

  /**
   * Fill the card form.
   *
   * Typed rather than `fill()`ed: Adyen's fields listen for the events real
   * typing produces, and a single `fill()` can leave the Drop-in believing the
   * form is still invalid — at which point the place button submits nothing and
   * the failure looks like a timeout on the thank-you page.
   */
  async fillAdyenCard(card = ADYEN_3DS_CARD): Promise<void> {
    await expect(this.adyenDropin).toBeVisible({ timeout: 30_000 })
    const fields: Array<
      [Parameters<typeof this.adyenField>[0], string, string]
    > = [
      ["cardNumber", "Card number", card.number],
      ["expiryDate", "Expiry date", card.exp],
      ["securityCode", "Security code", card.cvc],
    ]
    for (const [field, label, value] of fields) {
      const input = this.adyenField(field, label)
      await expect(input).toBeVisible({ timeout: 30_000 })
      await input.click()
      await input.pressSequentially(value, { delay: 20 })
    }

    // Fail here, on the form, rather than later on whatever was supposed to
    // follow the payment. An invalid field leaves the Drop-in reporting itself
    // invalid, the place button then submits nothing and — correctly — says
    // nothing, so the test goes on to wait out a full timeout on a 3DS iframe
    // that was never coming. A mistyped card number cost exactly that, and read
    // as a 3DS problem.
    //
    // The icon's name is read in English because this suite runs the default
    // locale; the localised checkout has its own test.
    await expect(
      this.adyenDropin.getByRole("img", { name: "Error" }),
      "Adyen rejected one of the card fields",
    ).toHaveCount(0)
  }

  /**
   * Open a row of the Drop-in's method list, and make sure it is the one open.
   *
   * The Drop-in opens its first row on its own, with an animation, and every
   * row below it moves while it does. A click with `force: true` skips
   * Playwright's stability check, so a click issued in that window lands on
   * whatever has slid under the point by then: on CI, Google Pay's row instead
   * of Klarna's, which disables the place button, or no row at all, which
   * leaves the card open. So the row is clicked once it has stopped moving, and
   * clicked again until it reports itself selected.
   */
  private async openAdyenRow(option: Locator): Promise<void> {
    await expect(async () => {
      await waitUntilStill(option)
      await option.click({ force: true })
      await expect(option).toBeChecked({ timeout: 2_000 })
    }).toPass({ timeout: 30_000 })
  }

  /**
   * PayPal's row in the Drop-in's method list.
   *
   * A radio, like every other method: the Drop-in offers cards and PayPal at
   * once, and which one is open is what decides who collects.
   */
  get adyenPayPalOption(): Locator {
    return this.adyenDropin.getByRole("radio", { name: /PayPal/i })
  }

  /**
   * PayPal's own pay button, inside the expanded row.
   *
   * The button itself lives in a cross-origin iframe PayPal renders, so this
   * addresses the wrapper Adyen mounts it into. Clicking that dispatches a real
   * mouse event at its centre, which the browser routes into the iframe — the
   * only way to reach a button no locator can see.
   */
  get adyenPayPalButton(): Locator {
    return this.adyenDropin.locator(".adyen-checkout__paypal__button").first()
  }

  /**
   * The application's reason for a disabled place button.
   *
   * Rendered from `collection.by === "gateway"` on the handoff: the library
   * ships no copy, so this test id is this repository's.
   */
  /**
   * PayPal's own button for the PayPal payment setting: the `<paypal-button>`
   * custom element PayPal's v6 SDK registers, in the container this
   * application names (`paypal-setting-button`). Not an iframe, unlike the
   * buttons PayPal renders for Adyen and Braintree.
   */
  get payPalSettingButton(): Locator {
    return this.page.locator(".paypal-setting-button paypal-button")
  }

  /** What the PayPal setting reports about itself — the terms gate, a refusal. */
  get payPalSettingError(): Locator {
    return this.page.locator("[data-testid=paypal-setting-error]")
  }

  /**
   * The card row in the same list.
   *
   * Only rendered when the Drop-in has more than one method to offer — with one
   * it shows the form and no radios at all — so it exists precisely on the
   * orders where switching back from PayPal is possible.
   */
  get adyenCardOption(): Locator {
    return this.adyenDropin.getByRole("radio", { name: /card/i })
  }

  /** Open PayPal's row and wait for its button to render. */
  async selectAdyenPayPal(): Promise<void> {
    await expect(this.adyenDropin).toBeVisible({ timeout: 30_000 })
    // Named, because the generic timeout that follows reads as a broken
    // checkout when it usually means PayPal is not switched on for the Adyen
    // account this organization points at.
    await expect(
      this.adyenPayPalOption,
      "the Drop-in offered no PayPal row — check that PayPal is enabled on the Adyen account",
    ).toBeVisible({ timeout: 30_000 })
    await this.openAdyenRow(this.adyenPayPalOption)
    await expect(this.adyenPayPalButton).toBeVisible({ timeout: 60_000 })
  }

  /** Google Pay's row in the Drop-in's method list. */
  get adyenGooglePayOption(): Locator {
    return this.adyenDropin.getByRole("radio", { name: /google pay/i })
  }

  /**
   * Google Pay's own button.
   *
   * A real DOM button, not an iframe: Google's `paymentsClient.createButton()`
   * returns an element that Adyen appends into this container. So unlike
   * PayPal's, this one can be addressed and clicked directly.
   */
  get adyenGooglePayButton(): Locator {
    return this.adyenDropin
      .locator("[data-testid=googlepay-button-container] button")
      .first()
  }

  /** Open Google Pay's row and wait for its button to render and settle. */
  async selectAdyenGooglePay(): Promise<void> {
    await expect(this.adyenDropin).toBeVisible({ timeout: 30_000 })
    // Named, because the timeout that follows otherwise reads as a broken
    // checkout: `isReadyToPay()` decides this, and a browser Google Pay does
    // not support drops the row before anything of ours runs.
    await expect(
      this.adyenGooglePayOption,
      "the Drop-in offered no Google Pay row — check isReadyToPay() in this browser and that Google Pay is enabled on the Adyen account",
    ).toBeVisible({ timeout: 30_000 })
    await this.openAdyenRow(this.adyenGooglePayOption)
    await expect(this.adyenGooglePayButton).toBeVisible({ timeout: 60_000 })
    await waitUntilStill(this.adyenGooglePayButton)
  }

  /**
   * This application's "save this card" checkbox, rendered for Stripe and
   * Braintree on a signed-in customer's order.
   */
  get saveCardCheckbox(): Locator {
    return this.page.locator("[data-testid=payment-setting-save-card]")
  }

  /**
   * Tick "save this card" and wait for the Payment Session it replaces.
   *
   * The choice is fixed when a session is created, so ticking the box creates a
   * new one and the payment form remounts on it — Stripe's Element on the new
   * PaymentIntent, Braintree's fields on the new client token. The wait is for
   * the box to settle checked and `form` to be back, so the card is typed into
   * the form that will actually be paid with.
   */
  async chooseToSaveCard(form: Locator = this.stripeElement): Promise<void> {
    await expect(this.saveCardCheckbox).toBeVisible({ timeout: 30_000 })
    await this.saveCardCheckbox.check()
    await expect(this.saveCardCheckbox).toBeChecked({ timeout: 30_000 })
    await expect(this.saveCardCheckbox).toBeEnabled({ timeout: 30_000 })
    await expect(form).toBeVisible({ timeout: 30_000 })
  }

  /**
   * Adyen's "Cards" row, for entering a new card.
   *
   * On a customer with cards already stored the Drop-in leads with those and
   * opens the first of them, so a new card has to be asked for explicitly.
   */
  get adyenNewCardOption(): Locator {
    return this.adyenDropin.getByRole("radio", { name: /^cards\b/i })
  }

  /**
   * The Drop-in's own consent checkbox, which Adyen renders when the session
   * was created with `vaulting` — `storePaymentMethodMode: askForConsent`.
   */
  get adyenSaveCardCheckbox(): Locator {
    return this.adyenDropin.getByRole("checkbox", {
      name: /save for my next payment/i,
    })
  }

  /**
   * Tick the Drop-in's consent box, the way a shopper does: on its label.
   *
   * Adyen styles the checkbox by laying the label's text over the real input,
   * so a click aimed at the input is intercepted and `check()` retries until
   * the test times out.
   */
  async saveAdyenCard(): Promise<void> {
    await expect(this.adyenSaveCardCheckbox).toBeVisible({ timeout: 30_000 })
    await this.adyenDropin
      .locator(".adyen-checkout__payment-method--selected")
      .getByText(/save for my next payment/i)
      .click()
    await expect(this.adyenSaveCardCheckbox).toBeChecked()
  }

  /**
   * Open the new-card row, whether or not stored cards come first.
   *
   * Waited for rather than counted: the rows render after the Drop-in's own
   * container, and a count taken in between reads zero and leaves the stored
   * card open. With more than one method on offer — always the case here — the
   * row exists.
   */
  async selectAdyenNewCard(): Promise<void> {
    await expect(this.adyenNewCardOption).toBeVisible({ timeout: 30_000 })
    await this.openAdyenRow(this.adyenNewCardOption)
  }

  /**
   * A card the customer stored earlier, under the Drop-in's "Saved payment
   * methods": brand and last four digits. Matched on the digits only, because
   * the brand's wording is Adyen's and changes with the locale.
   *
   * A row, not a radio: with a single saved card the Drop-in renders it as a
   * plain item, already open, above "More payment options".
   */
  adyenStoredCardOption(lastFour = ADYEN_3DS_CARD.number.slice(-4)): Locator {
    return this.adyenDropin
      .locator(".adyen-checkout__payment-method")
      .filter({ hasText: `•••• ${lastFour}` })
      .first()
  }

  /**
   * Pay with a stored card from the Drop-in's own list: open its row and type
   * the security code, which is all the Drop-in asks for again.
   */
  async payWithStoredAdyenCard(card = ADYEN_3DS_CARD): Promise<void> {
    const option = this.adyenStoredCardOption(card.number.slice(-4))
    await expect(option).toBeVisible({ timeout: 30_000 })
    // Opened only when it is not already: a click on the open row's header
    // would be harmless today, but nothing promises it stays a no-op.
    if (
      !(await option.evaluate((el) =>
        el.classList.contains("adyen-checkout__payment-method--selected"),
      ))
    ) {
      await option
        .locator(".adyen-checkout__payment-method__header")
        .click({ force: true })
    }
    const cvc = this.adyenField("securityCode", "Security code")
    await expect(cvc).toBeVisible({ timeout: 30_000 })
    await cvc.click()
    await cvc.pressSequentially(card.cvc, { delay: 20 })
    await expect(
      this.adyenDropin.getByRole("img", { name: "Error" }),
      "Adyen rejected the security code",
    ).toHaveCount(0)
  }

  /**
   * Klarna's "pay later" row in the Drop-in's method list.
   *
   * Adyen offers Klarna per market as up to three rows — pay later, pay over
   * time, pay now — and which ones appear is the account's and the order's
   * country's business. "Pay later" is the one Klarna's US playground always
   * shows.
   */
  get adyenKlarnaOption(): Locator {
    return this.adyenDropin.getByRole("radio", {
      name: /pay later with klarna/i,
    })
  }

  /**
   * Open Klarna's row.
   *
   * Nothing renders inside it: with the Drop-in's own pay button switched off,
   * Klarna has no fields and no button, and our place button is the one that
   * sends the shopper to Klarna.
   */
  async selectAdyenKlarna(): Promise<void> {
    await expect(this.adyenDropin).toBeVisible({ timeout: 30_000 })
    // Named, because the timeout that follows otherwise reads as a broken
    // checkout when it usually means Klarna is not enabled for this market and
    // currency on the Adyen account.
    await expect(
      this.adyenKlarnaOption,
      "the Drop-in offered no Klarna row — check that Klarna is enabled on the Adyen account for this market and currency",
    ).toBeVisible({ timeout: 30_000 })
    await this.openAdyenRow(this.adyenKlarnaOption)
  }

  /**
   * Complete a payment on Klarna's playground, from the redirect to the return.
   *
   * The confirmation step loads as a page of its own on another Klarna host,
   * sometimes after a login hop, so each step waits for its own page rather
   * than for the previous one to finish.
   *
   * Everything here is Klarna's UI, which changes without warning and is the
   * most likely thing in this path to break for reasons that are not ours.
   */
  async payWithKlarna(): Promise<void> {
    await this.page.waitForURL(/playground\.klarna\.com/, { timeout: 30_000 })

    await this.page
      .getByRole("textbox")
      .first()
      .fill(KLARNA_PLAYGROUND_PHONE, { timeout: 30_000 })
    await this.page.getByRole("button", { name: "Continue" }).click()
    await this.page
      .getByText("Enter the 6-digit code")
      .first()
      .waitFor({ timeout: 30_000 })
    await this.page
      .getByRole("textbox")
      .first()
      .pressSequentially(KLARNA_PLAYGROUND_CODE, { delay: 60 })

    await this.page.waitForURL(/payments\.playground\.klarna\.com/, {
      timeout: 30_000,
    })
    // Klarna sometimes asks the shopper to pick a plan first ("Choose how to
    // pay"), and sometimes goes straight to the confirmation.
    const pay = this.page.getByRole("button", { name: "Pay with Klarna" })
    const choosePlan = this.page.getByText(/choose how to pay/i).first()
    await expect(pay.or(choosePlan)).toBeVisible({ timeout: 30_000 })
    if (await choosePlan.isVisible()) {
      await this.page.getByRole("button", { name: "Continue" }).click()
    }
    await pay.click({ timeout: 30_000 })
  }

  /** Go back to the card row, which puts collection back on our own button. */
  async selectAdyenCard(): Promise<void> {
    await expect(this.adyenCardOption).toBeVisible({ timeout: 30_000 })
    await this.openAdyenRow(this.adyenCardOption)
  }

  /**
   * Pay through PayPal's own button, from the click to the approval.
   *
   * The popup listener is registered *before* the click that opens it: awaiting
   * the click first lets the event fire with nothing listening, and the wait
   * then times out on a window that is already open.
   *
   * Everything after the click is PayPal's own sandbox UI, which changes without
   * warning and is the most likely thing here to break for reasons that are not
   * this checkout's.
   */
  async payWithPayPal(
    credentials: PayPalCredentials,
    button: Locator = this.adyenPayPalButton,
  ): Promise<void> {
    const popupPromise = this.page.waitForEvent("popup", { timeout: 60_000 })
    await button.click({ force: true })
    const popup = await popupPromise
    await popup.waitForLoadState()

    await popup.fill("input[name=login_email]", credentials.email)
    // Two-step sign-in: the email is submitted on its own, and the password
    // field does not exist until it has been.
    await popup.click("#btnNext")
    await popup.fill("input[name=login_password]", credentials.password)
    await popup.click("#btnLogin")

    const banner = popup.locator("#gdpr-container >> text=Accept")
    if (await banner.isVisible().catch(() => false)) {
      await banner.click()
    }

    await popup.click('[data-testid="submit-button-initial"]', {
      timeout: 60_000,
    })
  }

  /**
   * Answer Adyen's 3DS challenge.
   *
   * `adyen-web` renders it in place — this is the sessions flow, where the
   * library owns the whole authentication round trip — so there is no
   * navigation to wait for, just an iframe that appears after the submit.
   */
  async submitThreeDSChallenge(password: string): Promise<void> {
    const iframe = this.page.locator("iframe[name=threeDSIframe]")
    await expect(iframe).toBeVisible({ timeout: 60_000 })
    const challenge = this.page.frameLocator("iframe[name=threeDSIframe]")
    const input = challenge.getByPlaceholder("enter the word 'password'")
    await expect(input).toBeVisible({ timeout: 30_000 })
    await input.fill(password)
    await challenge.locator("#buttonSubmit").click()
  }

  /**
   * Click place without waiting for the outcome.
   *
   * The card paths need this: the click submits the Drop-in, and what happens
   * next is a challenge to answer rather than a page to wait for.
   */
  async startPlaceOrder(): Promise<void> {
    await expect(this.placeButton).toBeEnabled()
    await this.placeButton.click()
  }

  /**
   * Wait for the thank-you page.
   *
   * Generous because the wait is a webhook round trip through Adyen, not a
   * local job: the library polls placeability until the authorization settles.
   */
  async expectPlaced(): Promise<void> {
    await expect(this.paymentRecap).toBeVisible({ timeout: 90_000 })
  }

  /**
   * Tick the privacy and terms box.
   *
   * It only renders when the organization or the order carries both URLs, and
   * the library treats a missing pair as accepted — so a no-op here is correct
   * rather than a silent skip. Tests assert on the place button, which tells
   * the truth either way.
   */
  async acceptTerms(): Promise<void> {
    if ((await this.termsCheckbox.count()) === 0) return
    // Scrolled into view first, on its own. Left to `check()`, the scroll and
    // the click are one action, and in a headed browser whose focus is still
    // inside a cross-origin iframe — a Braintree Hosted Field, just typed into
    // — the click lands in that frame instead: the checkbox sees no event at
    // all and `check()` fails with "did not change its state". A shopper
    // scrolls before clicking, so this is the automation's problem, not theirs.
    await this.termsCheckbox.scrollIntoViewIfNeeded()
    await this.termsCheckbox.check()
  }

  /**
   * Place the order and wait for the thank-you page.
   *
   * The generous timeout is the point of the wait: placing authorizes every
   * session, and authorizing runs in a background job that the library polls
   * for. A run that waits only for the default assertion timeout fails on a
   * payment that was about to succeed — the exact mistake the library's own
   * retry loop exists to avoid.
   */
  async placeOrder(): Promise<void> {
    await expect(this.placeButton).toBeEnabled()
    await this.placeButton.click()
    await expect(this.paymentRecap).toBeVisible({ timeout: 60_000 })
  }
}

# [7.1.0](https://github.com/commercelayer/mfe-checkout/compare/v7.0.2...v7.1.0) (2026-12-14)


### Bug Fixes

* **dev:** invalidate the webpack cache when react-components local mode changes ([93ab8ac](https://github.com/commercelayer/mfe-checkout/commit/93ab8ac7dbed9e4cebcdd50a14e606898d26b1eb))
* improve payment setting boxes style ([c07f42d](https://github.com/commercelayer/mfe-checkout/commit/c07f42d7fb3cbfe953af33becd91943a0327a82f))
* keep the fresh customer's password out of the fixture script's output ([fb7f2be](https://github.com/commercelayer/mfe-checkout/commit/fb7f2bea53b865998245c784f61a9978dbf779b5))
* keep the payment step open when a gift card changes the payment sessions and show payment_sessions.payment_instrument in thank you page ([30ee48f](https://github.com/commercelayer/mfe-checkout/commit/30ee48f5d731f0c2c0b7ab054b895aa0854da749))
* keep the payment step open when a reused payment session is in place ([c7dc081](https://github.com/commercelayer/mfe-checkout/commit/c7dc0814c6340cf7c7ff48a94c72c432ed0e16f2))
* show gift cards errors and payments recap in thank you page ([0e1b2d1](https://github.com/commercelayer/mfe-checkout/commit/0e1b2d1be4fcd73e2419a111755726bf63654ee9))


### Features

* add Braintree card, Apple Pay and PayPal payment sessions and a translated payment setting selection error ([b7ea06d](https://github.com/commercelayer/mfe-checkout/commit/b7ea06dc0b7d52069ee63e18918a703adabed75f))
* add gift card payment sessions components and e2e test coverage ([cb48ef7](https://github.com/commercelayer/mfe-checkout/commit/cb48ef74d0393705e7c7bf8e2b2fe441dcfb62c0))
* offer Adyen cards and wallets on the payment_sessions checkout ([e4803f8](https://github.com/commercelayer/mfe-checkout/commit/e4803f8c087fe859bed0ab0c58c5c0c94c3016dd))
* offer card saving on Stripe and cover vaulting with e2e tests ([799c6fa](https://github.com/commercelayer/mfe-checkout/commit/799c6fa5856af3303c37ecc5f83b721d84248648))
* offer Google Pay through Braintree beside the card fields ([f966694](https://github.com/commercelayer/mfe-checkout/commit/f966694c8e8fa27f4ea5959600f53fe0560cebed))
* offer Google Pay through Checkout.com on the payment_sessions model ([ada4407](https://github.com/commercelayer/mfe-checkout/commit/ada4407abd44e6b89020b5b17fd17bc97b77b9cd))
* offer Klarna through Adyen and cover it with e2e tests ([8f272ee](https://github.com/commercelayer/mfe-checkout/commit/8f272eea6c7d9250885b268c7d8ed7521d58cea7))
* offer the PayPal payment setting through PayPal's own button ([d1268ae](https://github.com/commercelayer/mfe-checkout/commit/d1268ae02ad49a51323453176838a2a8c8d61fbc))
* pay with Checkout.com cards on the payment_sessions model ([345a639](https://github.com/commercelayer/mfe-checkout/commit/345a6392de749da111671c8ddf6eece43e3a6260))
* render Stripe's Payment Element in the payment_sessions checkout ([e8ba2a3](https://github.com/commercelayer/mfe-checkout/commit/e8ba2a330e123608812bb42e55f6e6c8e24a45a5))
* select the only payment setting on payment_sessions orders ([38e19f3](https://github.com/commercelayer/mfe-checkout/commit/38e19f336bf925b1bec0dbada95f16f9a7c5f6bd))
* show a loader while a payment setting loads ([538ef6e](https://github.com/commercelayer/mfe-checkout/commit/538ef6e8dce37c14cdebd7cc54c760aeb3709489))
* word the save checkbox as a payment method outside Stripe ([e36ebfd](https://github.com/commercelayer/mfe-checkout/commit/e36ebfd9b95e0352f205755fd699a6d057679af8))

## [7.0.2](https://github.com/commercelayer/mfe-checkout/compare/v7.0.1...v7.0.2) (2026-11-18)


### Bug Fixes

* update next to 16.4.6 ([4aa7ceb](https://github.com/commercelayer/mfe-checkout/commit/4aa7ceb7cbd2b3ab40506974f430da19e822d00c))

## [7.0.1](https://github.com/commercelayer/mfe-checkout/compare/v7.0.0...v7.0.1) (2026-11-17)


### Bug Fixes

* keep a disabled step body from covering the Place order button ([8dfbab3](https://github.com/commercelayer/mfe-checkout/commit/8dfbab3d3adf5d7df1406ba5a69acf4eea9671f8))
* keep the step the customer picked when a loading cycle started earlier lands ([a6233f4](https://github.com/commercelayer/mfe-checkout/commit/a6233f44238390b72fdc447b8bfc3d33fdf97b86))
* update react-components to 5.0.13 and sdk to 8.0.4 ([d80ab72](https://github.com/commercelayer/mfe-checkout/commit/d80ab72090c254d815d6f47e7652cc664272d29c))
* update react-components to 5.0.14 ([8cb2973](https://github.com/commercelayer/mfe-checkout/commit/8cb2973c771824c15094a30d1dedf18c286b35ff))
* update react-components to 5.0.15 ([02b6159](https://github.com/commercelayer/mfe-checkout/commit/02b615931fc1f16798988aa488d48f9312390d66))
* wait for shipping method changes in flight before saving shipments ([4a73f63](https://github.com/commercelayer/mfe-checkout/commit/4a73f632913284476ad5196134c36cccd771b462))

# [7.0.0](https://github.com/commercelayer/mfe-checkout/compare/v6.5.9...v7.0.0) (2026-10-29)


### Bug Fixes

* pin the react-components preview in the form its own deps use ([7636675](https://github.com/commercelayer/mfe-checkout/commit/7636675daadd1b4fd4f65cbdb3e297f8b1f56351))
* show the skeleton while shipments load ([effae26](https://github.com/commercelayer/mfe-checkout/commit/effae2649f39d2b157b55f4eb26fc8921ac6d0e6))


### Features

* migrate to react-components v5 and replace the deprecated containers ([04cebb7](https://github.com/commercelayer/mfe-checkout/commit/04cebb734f9f392714c97bd9ee3b59810ba4bcc4))
* release the checkout on react-components v5 ([6482909](https://github.com/commercelayer/mfe-checkout/commit/64829092d1c226c7edacf9a57e343efdde40e922))


### BREAKING CHANGES

* the checkout runs on react-components v5, React 19 and SDK 8,
and the deprecated containers are gone, so forks that customize them have to
migrate. Orders are read and written through API version 2026-05, the address
forms use the organization's configured country and state lists, and builds
must run with webpack (`--webpack`); Turbopack is not supported.

## [6.5.9](https://github.com/commercelayer/mfe-checkout/compare/v6.5.8...v6.5.9) (2026-10-08)


### Bug Fixes

* bump deps, adjust klarna and customers tests ([eeb96a1](https://github.com/commercelayer/mfe-checkout/commit/eeb96a1b6589e37bafd82cb62f9ab90d6246a732))

## [6.5.8](https://github.com/commercelayer/mfe-checkout/compare/v6.5.7...v6.5.8) (2026-10-06)


### Bug Fixes

* avoid unattended behaviour for toggle on customer step for shipping address ([724b1f3](https://github.com/commercelayer/mfe-checkout/commit/724b1f3917a7937c12a4c31e61c936088dcaef93))

## [6.5.7](https://github.com/commercelayer/mfe-checkout/compare/v6.5.6...v6.5.7) (2026-09-25)


### Bug Fixes

* downgrade baseline-browser-mapping to version 2.11.25 and remove minimumReleaseAgeExclude entries ([dc3b819](https://github.com/commercelayer/mfe-checkout/commit/dc3b819b89ac75c8526350599971f3fd145d02f7))

## [6.5.6](https://github.com/commercelayer/mfe-checkout/compare/v6.5.5...v6.5.6) (2026-09-24)


### Bug Fixes

* update dependencies ([b888ed6](https://github.com/commercelayer/mfe-checkout/commit/b888ed68a7f1f04dc0d5b9d84c33c997a38828ef))

## [6.5.5](https://github.com/commercelayer/mfe-checkout/compare/v6.5.4...v6.5.5) (2026-08-21)


### Bug Fixes

* update depencencies respecting semver ([7242ca9](https://github.com/commercelayer/mfe-checkout/commit/7242ca97c694bbaa5d005b8107c73cfc0cd985c2))
* update GTM context methods to return promises for async handling ([3f755b3](https://github.com/commercelayer/mfe-checkout/commit/3f755b3dd0fd66ce12cd952865d4b6a6d48173f5))

## [6.5.4](https://github.com/commercelayer/mfe-checkout/compare/v6.5.3...v6.5.4) (2026-07-08)


### Bug Fixes

* defer setOrder to avoid render-phase state update warning ([568de3e](https://github.com/commercelayer/mfe-checkout/commit/568de3e6993425418d0b6078040ffb3678e3f3db))
* scroll Stripe payment tab into view before clicking ([e48b665](https://github.com/commercelayer/mfe-checkout/commit/e48b665830151f078fbd9774ab2b0644d56e4295))

## [6.5.3](https://github.com/commercelayer/mfe-checkout/compare/v6.5.2...v6.5.3) (2026-05-14)


### Bug Fixes

* update `next-i18next` to latest version ([b394588](https://github.com/commercelayer/mfe-checkout/commit/b394588918bdffd2102b5a27b366db65f0bcb647))
* update packages to latest minor ([eeb09b5](https://github.com/commercelayer/mfe-checkout/commit/eeb09b59bc2a0cd022ed9391fd18761be29504bc))

## [6.5.2](https://github.com/commercelayer/mfe-checkout/compare/v6.5.1...v6.5.2) (2026-04-30)


### Bug Fixes

* Stripe selector tests ([cb51a6b](https://github.com/commercelayer/mfe-checkout/commit/cb51a6b11947b704bf9f06d7c99976eab5a931d4))

## [6.5.1](https://github.com/commercelayer/mfe-checkout/compare/v6.5.0...v6.5.1) (2026-04-08)


### Bug Fixes

* refine place order button on errors ([6b4a68f](https://github.com/commercelayer/mfe-checkout/commit/6b4a68f73c1be45c4c532c0dda26002f3acd0ae9))

# [6.5.0](https://github.com/commercelayer/mfe-checkout/compare/v6.4.6...v6.5.0) (2026-03-19)


### Bug Fixes

* update @commercelayer/react-components to version 4.29.5 ([902c60d](https://github.com/commercelayer/mfe-checkout/commit/902c60d6340214a91c2c2ad730ab02a1949870ff))


### Features

* fallback on privacy and terms urls in organization config ([82e42bd](https://github.com/commercelayer/mfe-checkout/commit/82e42bdcd8a532e812aebaff3c5918c00e55b306))

## [6.4.6](https://github.com/commercelayer/mfe-checkout/compare/v6.4.5...v6.4.6) (2026-03-09)


### Bug Fixes

* upgrade dependencies ([19e2ce3](https://github.com/commercelayer/mfe-checkout/commit/19e2ce3128a3a045df2196df90b7024dcf827ce2))

## [6.4.5](https://github.com/commercelayer/mfe-checkout/compare/v6.4.4...v6.4.5) (2026-02-20)


### Bug Fixes

* avoid double adyen payments with single payment ([710333d](https://github.com/commercelayer/mfe-checkout/commit/710333d871fa2a0dd500775473a957233381940b))
* update packages and add tests for expired order on adyen and partial payments ([ebd36a1](https://github.com/commercelayer/mfe-checkout/commit/ebd36a1467369eaf1e6d9461875dad8a55ca377f))
* upgrade dependencies and adyen-web ([9b13186](https://github.com/commercelayer/mfe-checkout/commit/9b131868ac99ffd22e54a67d60506adfd7cf0f23))

## [6.4.4](https://github.com/commercelayer/mfe-checkout/compare/v6.4.3...v6.4.4) (2026-01-27)


### Bug Fixes

* enable place order button with gift card and adyen as single payment method ([50b3e15](https://github.com/commercelayer/mfe-checkout/commit/50b3e151fe018d756e1acc5845e8acff49d37a8a))
* upgrade dependencies and adjust stripe tests ([2f44d74](https://github.com/commercelayer/mfe-checkout/commit/2f44d74a47262cf6c18ebc59cce678a12b42a024))

## [6.4.3](https://github.com/commercelayer/mfe-checkout/compare/v6.4.2...v6.4.3) (2025-12-17)


### Bug Fixes

* update all dependencies ([615dfa3](https://github.com/commercelayer/mfe-checkout/commit/615dfa325c6829cac164be2d731b10d190e610dd))

## [6.4.2](https://github.com/commercelayer/mfe-checkout/compare/v6.4.1...v6.4.2) (2025-12-11)


### Bug Fixes

* update packages ([7dd9c20](https://github.com/commercelayer/mfe-checkout/commit/7dd9c205da0e5bbd11eba7c784d01a00e5f66fb5))

## [6.4.1](https://github.com/commercelayer/mfe-checkout/compare/v6.4.0...v6.4.1) (2025-12-03)


### Bug Fixes

* avoid placed order with unpaid payment_status ([568b79e](https://github.com/commercelayer/mfe-checkout/commit/568b79eb677ab2e42c3c941daff0c5ed96b8e5fd))

# [6.4.0](https://github.com/commercelayer/mfe-checkout/compare/v6.3.0...v6.4.0) (2025-11-13)


### Features

* add optional company and option to hide promo code ([d162643](https://github.com/commercelayer/mfe-checkout/commit/d16264378f1e476e390d9f4b864d0d950619d460))

# [6.3.0](https://github.com/commercelayer/mfe-checkout/compare/v6.2.6...v6.3.0) (2025-11-12)


### Features

* enable partial payment with givex on adyen ([e98dbaf](https://github.com/commercelayer/mfe-checkout/commit/e98dbaf94fd8b289dfb12ec07e91b0ea90fa8858))

## [6.2.6](https://github.com/commercelayer/mfe-checkout/compare/v6.2.5...v6.2.6) (2025-11-04)


### Bug Fixes

* update github release workflow ([04c7428](https://github.com/commercelayer/mfe-checkout/commit/04c7428b59e533e8d2ecd92e6bb2b3847d99d05a))
* upgrade packages to latest version ([2ae0cbf](https://github.com/commercelayer/mfe-checkout/commit/2ae0cbfa383f8128061be354c015a3f9d15a1551))

## [6.2.5](https://github.com/commercelayer/mfe-checkout/compare/v6.2.4...v6.2.5) (2025-10-24)


### Bug Fixes

* keep checkbox status on customer step ([910fb0f](https://github.com/commercelayer/mfe-checkout/commit/910fb0f0e08e7d9361d69f6d03a14e668976471c))

## [6.2.4](https://github.com/commercelayer/mfe-checkout/compare/v6.2.3...v6.2.4) (2025-10-08)


### Bug Fixes

* always display customer email even when cleared ([3ae22a7](https://github.com/commercelayer/mfe-checkout/commit/3ae22a7853922129de6028e423f3ddd34864127d))

## [6.2.3](https://github.com/commercelayer/mfe-checkout/compare/v6.2.2...v6.2.3) (2025-10-08)


### Bug Fixes

* save customer address checkbox on step re-opening ([58ccf01](https://github.com/commercelayer/mfe-checkout/commit/58ccf018760260fd174438aaad474ae62ac07ea6))

## [6.2.2](https://github.com/commercelayer/mfe-checkout/compare/v6.2.1...v6.2.2) (2025-10-01)


### Bug Fixes

* avoid refresh on address save with no changes ([236b305](https://github.com/commercelayer/mfe-checkout/commit/236b305381016783303d7c2f48f11069e465c252))

## [6.2.1](https://github.com/commercelayer/mfe-checkout/compare/v6.2.0...v6.2.1) (2025-09-23)


### Bug Fixes

* avoid a redirect to the thankyou page url if present on expired pending order ([ed98925](https://github.com/commercelayer/mfe-checkout/commit/ed98925429a137e28d3826e194be9cab6934bb91))

# [6.2.0](https://github.com/commercelayer/mfe-checkout/compare/v6.1.0...v6.2.0) (2025-09-12)


### Features

* add support to timed checkout using future order's `expire_at` attribute ([fa21744](https://github.com/commercelayer/mfe-checkout/commit/fa2174482de25cf63ef063066e2246687353fa0a))

# [6.1.0](https://github.com/commercelayer/mfe-checkout/compare/v6.0.4...v6.1.0) (2025-09-09)


### Features

* add support for Croatian and Slovenian languages ([aeb6e7e](https://github.com/commercelayer/mfe-checkout/commit/aeb6e7e5d1c28fca13d51dfaa7e800c01ea48afc))

## [6.0.4](https://github.com/commercelayer/mfe-checkout/compare/v6.0.3...v6.0.4) (2025-08-27)


### Bug Fixes

* calculate proper taxes on address change ([79f12ad](https://github.com/commercelayer/mfe-checkout/commit/79f12ad86216dba6858d0a22d8b825f3909cd381))

## [6.0.3](https://github.com/commercelayer/mfe-checkout/compare/v6.0.2...v6.0.3) (2025-08-26)


### Bug Fixes

* set place order button as fixed on mobile ([0cb5a2f](https://github.com/commercelayer/mfe-checkout/commit/0cb5a2ffd877f85a650493cfa555b57212323bc6))

## [6.0.2](https://github.com/commercelayer/mfe-checkout/compare/v6.0.1...v6.0.2) (2025-08-21)


### Bug Fixes

* upgrade deps and use new relic browser agent package ([fff151d](https://github.com/commercelayer/mfe-checkout/commit/fff151db1fb8f033e9fb80741e56ba51419d848d))

## [6.0.1](https://github.com/commercelayer/mfe-checkout/compare/v6.0.0...v6.0.1) (2025-08-20)


### Bug Fixes

* improve coupon button on mobile ([f7bf3b5](https://github.com/commercelayer/mfe-checkout/commit/f7bf3b5eb2b6829f818df8657039e6b157d73090))

# [6.0.0](https://github.com/commercelayer/mfe-checkout/compare/v5.10.2...v6.0.0) (2025-08-18)


### Bug Fixes

* avoid hover effect on selected customer address ([a207ec2](https://github.com/commercelayer/mfe-checkout/commit/a207ec228788c59f3f8a824a7f6b58340d268c78))


### Features

* remove twin-macro and styled components ([0224504](https://github.com/commercelayer/mfe-checkout/commit/02245043fd692de948efb3202411729665384fa3))
* upgrade to tailwind v4 ([1b0d68d](https://github.com/commercelayer/mfe-checkout/commit/1b0d68dbb7c7fbbedea3c587b1b4cfa32a0854fa))


### BREAKING CHANGES

* mfe-checkout is now upgraded to tailwind 4.x and support to styled-compoments and twin.macro has been dropped

## [5.10.2](https://github.com/commercelayer/mfe-checkout/compare/v5.10.1...v5.10.2) (2025-08-06)


### Bug Fixes

* save customer address on third party payments ([2494efb](https://github.com/commercelayer/mfe-checkout/commit/2494efb7bc848b3dec49ed02ec192878aef73ef2))

## [5.10.1](https://github.com/commercelayer/mfe-checkout/compare/v5.10.0...v5.10.1) (2025-07-30)


### Bug Fixes

* allow checkout.com with and without auto capture ([d1acc29](https://github.com/commercelayer/mfe-checkout/commit/d1acc2911e95b6964110ac10fb46e0ee2a8c779a))

# [5.10.0](https://github.com/commercelayer/mfe-checkout/compare/v5.9.0...v5.10.0) (2025-07-29)


### Features

* add support to `hide_item_codes` configuration ([8496efb](https://github.com/commercelayer/mfe-checkout/commit/8496efb1f8bceadc69fcda616606867240eeb70a))

# [5.9.0](https://github.com/commercelayer/mfe-checkout/compare/v5.8.3...v5.9.0) (2025-07-24)


### Bug Fixes

* avoid checkout.com credit card form to clear when details are entered ([9066d39](https://github.com/commercelayer/mfe-checkout/commit/9066d39b50842851f05d2c46add0726b09417ef2))


### Features

* add loader to payment step with third party payment providers ([ffd859f](https://github.com/commercelayer/mfe-checkout/commit/ffd859f1ad0d4e83d0fff785d42eb8941a6120b6))

## [5.8.3](https://github.com/commercelayer/mfe-checkout/compare/v5.8.2...v5.8.3) (2025-07-01)


### Bug Fixes

* improve checkout.com support ([8e3e4fe](https://github.com/commercelayer/mfe-checkout/commit/8e3e4fe74f72a30b5a5e3bacb144c52c562f4081))
* support checkout.com when is the only payment method ([69bb04e](https://github.com/commercelayer/mfe-checkout/commit/69bb04e9852dd5cf61c9e53d848f6e213119e678))

## [5.8.2](https://github.com/commercelayer/mfe-checkout/compare/v5.8.1...v5.8.2) (2025-06-24)


### Bug Fixes

* skip delivery step with default shipping method and one customer address ([5f8fc15](https://github.com/commercelayer/mfe-checkout/commit/5f8fc15a7e833aa926ea7a122abdf589c75cec18))

## [5.8.1](https://github.com/commercelayer/mfe-checkout/compare/v5.8.0...v5.8.1) (2025-06-20)


### Bug Fixes

* update to biomejs 2.0 ([3ffd94d](https://github.com/commercelayer/mfe-checkout/commit/3ffd94dea0c2d01589a2179d339deb07647e9abc))

# [5.8.0](https://github.com/commercelayer/mfe-checkout/compare/v5.7.1...v5.8.0) (2025-06-18)


### Bug Fixes

* show place order button on payment step on mobile ([c472943](https://github.com/commercelayer/mfe-checkout/commit/c47294377c000cda8f9b5dd7e061c2d4ba59c11a))


### Features

* scroll to top on thankyou page ([0c9084f](https://github.com/commercelayer/mfe-checkout/commit/0c9084fcc2ae2294bad7cec6cc6edb1d1f64391d))

## [5.7.1](https://github.com/commercelayer/mfe-checkout/compare/v5.7.0...v5.7.1) (2025-06-16)


### Bug Fixes

* avoid start rendering thankyou page if there is a custom one ([a7f7e09](https://github.com/commercelayer/mfe-checkout/commit/a7f7e0970dbbb32b67711a1f3e508ed6ed8cc34b))

# [5.7.0](https://github.com/commercelayer/mfe-checkout/compare/v5.6.1...v5.7.0) (2025-06-11)


### Features

* allow thank you page with customer token even if order is approved ([3e7d227](https://github.com/commercelayer/mfe-checkout/commit/3e7d227b1fd5f1b463603a1af2a0a09570e5d71e))

## [5.6.1](https://github.com/commercelayer/mfe-checkout/compare/v5.6.0...v5.6.1) (2025-06-03)


### Bug Fixes

* check order status on stripe dropin change to avoid delay on Apple Pay ([8a53ca6](https://github.com/commercelayer/mfe-checkout/commit/8a53ca617deac13c8be555a3d8b87866637588e3))

# [5.6.0](https://github.com/commercelayer/mfe-checkout/compare/v5.5.0...v5.6.0) (2025-05-29)


### Bug Fixes

* avoid confirming a payment if order become `draft` during checkout ([f6e70dc](https://github.com/commercelayer/mfe-checkout/commit/f6e70dcaabd3869788d2ab9fc269ca0183371c41))
* pnpm-lock.yaml ([d1cd8ba](https://github.com/commercelayer/mfe-checkout/commit/d1cd8ba80baa192983abf4d577dff8c0fce876a9))


### Features

* Add CKO styles ([637abb5](https://github.com/commercelayer/mfe-checkout/commit/637abb58fa2317e590f1969e5e9999c60028ed7e))
* Update commercelayer react components to the latest version. Closes [#524](https://github.com/commercelayer/mfe-checkout/issues/524). ([90cb106](https://github.com/commercelayer/mfe-checkout/commit/90cb10649fd35ce3613f120b4edcc43f4f764e1b))

# [5.5.0](https://github.com/commercelayer/mfe-checkout/compare/v5.4.0...v5.5.0) (2025-05-14)


### Features

* add organization slug support on config URLs ([bf3f3dd](https://github.com/commercelayer/mfe-checkout/commit/bf3f3dd11954a616a449e0b203fe08146d06eb35))

# [5.4.0](https://github.com/commercelayer/mfe-checkout/compare/v5.3.0...v5.4.0) (2025-05-09)


### Features

* add support to order `token` attribute on organization config urls ([329a6d0](https://github.com/commercelayer/mfe-checkout/commit/329a6d09befae3d1a9d404358405a0cf6e2b2c52))

# [5.3.0](https://github.com/commercelayer/mfe-checkout/compare/v5.2.0...v5.3.0) (2025-05-05)


### Bug Fixes

* remove contraints on customer address ([61a164e](https://github.com/commercelayer/mfe-checkout/commit/61a164e9c42744600ca85a08ceded314a921b3e1))


### Features

* Add Stripe Connected Account. Closes [#510](https://github.com/commercelayer/mfe-checkout/issues/510). ([de27ff1](https://github.com/commercelayer/mfe-checkout/commit/de27ff18c18dc5ccd42498f2bedbc464075e5675))

# [5.2.0](https://github.com/commercelayer/mfe-checkout/compare/v5.1.0...v5.2.0) (2025-03-18)


### Bug Fixes

* add translated placeholder to state/province select and upgrade dependencies ([118cb83](https://github.com/commercelayer/mfe-checkout/commit/118cb8321613a37ee499c497daca11c4f7586e76))


### Features

* refine Italian translations and add placing translations ([1cd7a46](https://github.com/commercelayer/mfe-checkout/commit/1cd7a46eda320007a3ab95539f7533247b121218))

# [5.1.0](https://github.com/commercelayer/mfe-checkout/compare/v5.0.1...v5.1.0) (2025-02-25)


### Bug Fixes

* change wire transfer to manual payment ([f1a18c5](https://github.com/commercelayer/mfe-checkout/commit/f1a18c5e1bb59003f343931f8501ef71c6359212))
* replace slug on cart url with organization ([86ce969](https://github.com/commercelayer/mfe-checkout/commit/86ce9697937f42c010a49304a896327c376c7768))


### Features

* add optional billing info ([ddddaef](https://github.com/commercelayer/mfe-checkout/commit/ddddaef3b15e8752d5aa9558aeb8bf4674f7d9b2))

## [5.0.1](https://github.com/commercelayer/mfe-checkout/compare/v5.0.0...v5.0.1) (2025-02-18)


### Bug Fixes

* adjust input styles to support new adyen dropin ([0e94070](https://github.com/commercelayer/mfe-checkout/commit/0e940703a241873d9bdf1b40b833060b6a97285c))

# [5.0.0](https://github.com/commercelayer/mfe-checkout/compare/v4.13.0...v5.0.0) (2025-02-18)


### Performance Improvements

* replace eslint with biome ([dad7f74](https://github.com/commercelayer/mfe-checkout/commit/dad7f74b3f2ed4013e06688fb71f97ad5cd16a00))


### BREAKING CHANGES

* we decided to replace eslint and prettier with biome. No new feature, just syntax changes

# [4.13.0](https://github.com/commercelayer/mfe-checkout/compare/v4.12.1...v4.13.0) (2025-02-18)


### Features

* upgrade to next v15.1.6 ([40ffb35](https://github.com/commercelayer/mfe-checkout/commit/40ffb35f237acfe64bd8ab443d1d8c26f119df8d))

## [4.12.1](https://github.com/commercelayer/mfe-checkout/compare/v4.12.0...v4.12.1) (2024-11-21)


### Bug Fixes

* address vulnerability on dependencies ([c790678](https://github.com/commercelayer/mfe-checkout/commit/c790678be0e9960544ca4457dd36ad33fd6fe6ab))

# [4.12.0](https://github.com/commercelayer/mfe-checkout/compare/v4.11.3...v4.12.0) (2024-11-14)


### Features

* upgrade dependencies ([93fceac](https://github.com/commercelayer/mfe-checkout/commit/93fceace252b2288a70938fc9b5a61418c0c57c5))
* upgrade to nextjs 15 ([380e7d3](https://github.com/commercelayer/mfe-checkout/commit/380e7d303bd92837d268cc903c0bcdacf543e932))

## [4.11.3](https://github.com/commercelayer/mfe-checkout/compare/v4.11.2...v4.11.3) (2024-10-10)


### Bug Fixes

* avoid infinite loop for expired access token ([48352df](https://github.com/commercelayer/mfe-checkout/commit/48352df71f5919311ccc2ac32957eca53f643b24))

## [4.11.2](https://github.com/commercelayer/mfe-checkout/compare/v4.11.1...v4.11.2) (2024-10-03)


### Bug Fixes

* show apple pay on stripe ([9b798ce](https://github.com/commercelayer/mfe-checkout/commit/9b798ce2ee90d510e15cbb287a3674510cbfddd3))
* update dependencies ([307660d](https://github.com/commercelayer/mfe-checkout/commit/307660d618a7a859be78b0454dd5b7c99bf69b49))

## [4.11.1](https://github.com/commercelayer/mfe-checkout/compare/v4.11.0...v4.11.1) (2024-09-17)


### Bug Fixes

* avoid removing adyen supported languages ([9f5901f](https://github.com/commercelayer/mfe-checkout/commit/9f5901f9985066bda538b8a5d74db68c8e282843))

# [4.11.0](https://github.com/commercelayer/mfe-checkout/compare/v4.10.3...v4.11.0) (2024-09-16)


### Bug Fixes

* update dependencies ([d465d02](https://github.com/commercelayer/mfe-checkout/commit/d465d024ffadb960398c3f8b9639e88b9d8b1b3c))


### Features

* add support for Portuguese language ([61143c7](https://github.com/commercelayer/mfe-checkout/commit/61143c7de73a5b11f3e37f9fd2b3765b515e13ba))

## [4.10.3](https://github.com/commercelayer/mfe-checkout/compare/v4.10.2...v4.10.3) (2024-07-31)


### Bug Fixes

* disable payment change on order place ([27c381e](https://github.com/commercelayer/mfe-checkout/commit/27c381e5621d6a7cba42d41d0d7297773dc8d386))
* update components ([b3ed451](https://github.com/commercelayer/mfe-checkout/commit/b3ed451f40e1e1ad85ae99bf946d21b581282752))

## [4.10.2](https://github.com/commercelayer/mfe-checkout/compare/v4.10.1...v4.10.2) (2024-07-11)


### Bug Fixes

* update dependencies ([3cdde74](https://github.com/commercelayer/mfe-checkout/commit/3cdde749af524ef45c323fece1abfd8494127182))

## [4.10.1](https://github.com/commercelayer/mfe-checkout/compare/v4.10.0...v4.10.1) (2024-05-15)


### Bug Fixes

* avoid automatic place on page reload for adyen when selecting a customer payment source ([c16dc25](https://github.com/commercelayer/mfe-checkout/commit/c16dc258cf76e212e07f3a8050a7b809e0bdb87d))
* enable Link as selectable saved payment source ([ed4ac0f](https://github.com/commercelayer/mfe-checkout/commit/ed4ac0f8c409bfb2e9015cd1d025c8222602b4ee))
* use loader for payment methods for logged in customer ([90e30f2](https://github.com/commercelayer/mfe-checkout/commit/90e30f2558f608d2c9f23749ecd0ed2fb65ed99d))

# [4.10.0](https://github.com/commercelayer/mfe-checkout/compare/v4.9.0...v4.10.0) (2024-04-05)


### Features

* add support for Hungarian language ([80e86e1](https://github.com/commercelayer/mfe-checkout/commit/80e86e192f5d006d908c38331a702c2a9ac61d20))

# [4.9.0](https://github.com/commercelayer/mfe-checkout/compare/v4.8.3...v4.9.0) (2024-04-05)


### Features

* override countries and states with organization config and preselect a default country ([961dc33](https://github.com/commercelayer/mfe-checkout/commit/961dc33f1eeaee7c990f8993d19a6f28c88dd044))

## [4.8.3](https://github.com/commercelayer/mfe-checkout/compare/v4.8.2...v4.8.3) (2024-04-02)


### Bug Fixes

* adjust logic on step complete on page reload ([2722bda](https://github.com/commercelayer/mfe-checkout/commit/2722bda972e51ed5ce531a0b34313a0bcbd4355c))

## [4.8.2](https://github.com/commercelayer/mfe-checkout/compare/v4.8.1...v4.8.2) (2024-04-02)


### Bug Fixes

* rollback `AppProvider` logic on fetching initial order ([d60ede0](https://github.com/commercelayer/mfe-checkout/commit/d60ede0dd947cd58a17cd668f953172fae1e9f70))

## [4.8.1](https://github.com/commercelayer/mfe-checkout/compare/v4.8.0...v4.8.1) (2024-03-28)


### Bug Fixes

* use correct check on is new address form ([cb30d39](https://github.com/commercelayer/mfe-checkout/commit/cb30d39f57bac06d73d538522d1f6b13fee61bab))

# [4.8.0](https://github.com/commercelayer/mfe-checkout/compare/v4.7.0...v4.8.0) (2024-03-20)


### Features

* use custom thank you page from organization config ([79fac55](https://github.com/commercelayer/mfe-checkout/commit/79fac55539ae09376ac2cc46df1fbfa77b152e32))

# [4.7.0](https://github.com/commercelayer/mfe-checkout/compare/v4.6.2...v4.7.0) (2024-03-08)


### Features

* add French translations ([f4de671](https://github.com/commercelayer/mfe-checkout/commit/f4de6713bc938c1a28c66adcfe398949953b0257))
* enhance order subscription payment source amend ([cb67d11](https://github.com/commercelayer/mfe-checkout/commit/cb67d116bbca3e09e058556f6689f8e304b24f06))

## [4.6.2](https://github.com/commercelayer/mfe-checkout/compare/v4.6.1...v4.6.2) (2024-03-05)


### Bug Fixes

* prevent changing payment source while placing order ([e162386](https://github.com/commercelayer/mfe-checkout/commit/e162386fd03fb2e5395510ef89251b9fa29a3194))


### Performance Improvements

* update all dependencies ([deba076](https://github.com/commercelayer/mfe-checkout/commit/deba0766b1543e1acd6ae245edbcc2f2ec6e42d3))

## [4.6.1](https://github.com/commercelayer/mfe-checkout/compare/v4.6.0...v4.6.1) (2024-02-20)


### Bug Fixes

* use customer address in address reference ([4e23a90](https://github.com/commercelayer/mfe-checkout/commit/4e23a908f2c098f0f44ff0f020971af6617073bf))

# [4.6.0](https://github.com/commercelayer/mfe-checkout/compare/v4.5.4...v4.6.0) (2024-02-16)


### Features

* add Spanish support and translations ([39d91f5](https://github.com/commercelayer/mfe-checkout/commit/39d91f548b15002dc86871b3daadb91e81aa0bb7))

## [4.5.4](https://github.com/commercelayer/mfe-checkout/compare/v4.5.3...v4.5.4) (2024-02-13)


### Performance Improvements

* add audit step to ci and update deps ([6f02e2c](https://github.com/commercelayer/mfe-checkout/commit/6f02e2cc3093ce719800035f2fa525c4839ded47))

## [4.5.3](https://github.com/commercelayer/mfe-checkout/compare/v4.5.2...v4.5.3) (2024-02-12)


### Bug Fixes

* remove empty div for `Errors` component when no errors to display ([aca3f2b](https://github.com/commercelayer/mfe-checkout/commit/aca3f2bbfcbf87c187ab34dc8b62467c8fde4c0d))

## [4.5.2](https://github.com/commercelayer/mfe-checkout/compare/v4.5.1...v4.5.2) (2024-01-19)


### Bug Fixes

* redirect to thank you page skipping errors if order is in a `placed` status ([c3072ea](https://github.com/commercelayer/mfe-checkout/commit/c3072eabe4b10ae8ea0af02a12711a5c1d9e0acd))

## [4.5.1](https://github.com/commercelayer/mfe-checkout/compare/v4.5.0...v4.5.1) (2024-01-11)


### Bug Fixes

* adjust klarna test ([c985806](https://github.com/commercelayer/mfe-checkout/commit/c9858069456753838881114b409115e3c5dd2d0d))

# [4.5.0](https://github.com/commercelayer/mfe-checkout/compare/v4.4.3...v4.5.0) (2024-01-11)


### Features

* add Polish support and translations ([c05bfc9](https://github.com/commercelayer/mfe-checkout/commit/c05bfc923481f0b9f4ccae2caf255d969ff34d1d))

## [4.4.3](https://github.com/commercelayer/mfe-checkout/compare/v4.4.2...v4.4.3) (2024-01-04)


### Bug Fixes

* avoid saving a customer payment source on order with subscription ([99e6872](https://github.com/commercelayer/mfe-checkout/commit/99e68720bf0760a21038e6e98397e1d41caf713e))

## [4.4.2](https://github.com/commercelayer/mfe-checkout/compare/v4.4.1...v4.4.2) (2023-12-22)


### Bug Fixes

* display stock transfer on shipment section ([b4309d9](https://github.com/commercelayer/mfe-checkout/commit/b4309d9a6cafa63832b2cdf24aa48b6a5a207f85))
* prevent saving a customer payment source if already saved when a subscription is present ([771f253](https://github.com/commercelayer/mfe-checkout/commit/771f253d631fa6ee80a05bcf0130f960c83cfdc8))

## [4.4.1](https://github.com/commercelayer/mfe-checkout/compare/v4.4.0...v4.4.1) (2023-12-21)


### Bug Fixes

* improve check for `subscription_created_at` attribute ([c5ebb05](https://github.com/commercelayer/mfe-checkout/commit/c5ebb055a0c1cac191518df923bb4d3445875c35))

# [4.4.0](https://github.com/commercelayer/mfe-checkout/compare/v4.3.2...v4.4.0) (2023-12-13)


### Bug Fixes

* remove `return to cart` link on thank you page ([fd600d0](https://github.com/commercelayer/mfe-checkout/commit/fd600d0d5580a7ebce8f92e1477040b7d31e194c))


### Features

* improve subscriptions support during checkout flow ([6322538](https://github.com/commercelayer/mfe-checkout/commit/63225389255781421958413956e315621ec22054))
* save payment details if a customer is paying a failing order originated by an order subscription ([6c25e9b](https://github.com/commercelayer/mfe-checkout/commit/6c25e9bd30159866c6c9a5a20fcec20ba8d2922b))

## [4.3.2](https://github.com/commercelayer/mfe-checkout/compare/v4.3.1...v4.3.2) (2023-11-21)


### Bug Fixes

* adjust duration and primary light color ([fec09ca](https://github.com/commercelayer/mfe-checkout/commit/fec09ca6a5db9a996b63c73c9903fe0d7cc1b07c))

## [4.3.1](https://github.com/commercelayer/mfe-checkout/compare/v4.3.0...v4.3.1) (2023-11-16)


### Bug Fixes

* check email format and form submit validation ([cb982d6](https://github.com/commercelayer/mfe-checkout/commit/cb982d6513f21d7e1ca947c589987f0c27945ade))


### Performance Improvements

* reduce bundle size, removing states and countries from react-components ([4e614f9](https://github.com/commercelayer/mfe-checkout/commit/4e614f9fcfb221ca6799f4469b848af586d49cf1))

# [4.3.0](https://github.com/commercelayer/mfe-checkout/compare/v4.2.5...v4.3.0) (2023-11-10)


### Bug Fixes

* change export to build command ([e440c4d](https://github.com/commercelayer/mfe-checkout/commit/e440c4d1c8cc263c519580dfd983f7978eb246db))


### Features

* upgrade to nextjs `v14` and remove adyen languages not supported ([edbd9c0](https://github.com/commercelayer/mfe-checkout/commit/edbd9c0d00d80190342e6e85748e80a7d55b8b6f))

## [4.2.5](https://github.com/commercelayer/mfe-checkout/compare/v4.2.4...v4.2.5) (2023-11-09)


### Bug Fixes

* skip `begin_checkout` event when completing payment or reload page on `placed` orders ([5b4c3c4](https://github.com/commercelayer/mfe-checkout/commit/5b4c3c4d93f59f7f875711f4d71f9a09b986fb53))

## [4.2.4](https://github.com/commercelayer/mfe-checkout/compare/v4.2.3...v4.2.4) (2023-11-07)


### Bug Fixes

* enforce check for `require-await` and remove useless `async` ([91f3015](https://github.com/commercelayer/mfe-checkout/commit/91f30156bb2c3ab2cb581e332542da67b9d83095))

## [4.2.3](https://github.com/commercelayer/mfe-checkout/compare/v4.2.2...v4.2.3) (2023-11-03)


### Bug Fixes

* avoid check on country code lock for digital orders ([b34c2d1](https://github.com/commercelayer/mfe-checkout/commit/b34c2d141f85ea66be44aca935ca3b36999b430e))

## [4.2.2](https://github.com/commercelayer/mfe-checkout/compare/v4.2.1...v4.2.2) (2023-11-02)


### Bug Fixes

* ignore `shipping_country_code_lock` for order with digital products only ([0b41ed1](https://github.com/commercelayer/mfe-checkout/commit/0b41ed1610b9dc978bdbc164bf859616a74b7dcb))
* refer to billing address for order with digital products only ([11f8e41](https://github.com/commercelayer/mfe-checkout/commit/11f8e4182a1cf01eb0e0c1cebd1bb65f51fb30d5))

## [4.2.1](https://github.com/commercelayer/mfe-checkout/compare/v4.2.0...v4.2.1) (2023-10-25)


### Bug Fixes

* show all form errors and avoid blinking on border ([4c37447](https://github.com/commercelayer/mfe-checkout/commit/4c3744758aa78ebf62450b5d1e2fece6c4c38a66))

# [4.2.0](https://github.com/commercelayer/mfe-checkout/compare/v4.1.5...v4.2.0) (2023-10-20)


### Features

* improve GTM performances removing calls to Commerce Layer ([95e6840](https://github.com/commercelayer/mfe-checkout/commit/95e68406a38c1ea4a96e902c5596c593a3193669))

## [4.1.5](https://github.com/commercelayer/mfe-checkout/compare/v4.1.4...v4.1.5) (2023-10-20)


### Performance Improvements

* make two setup calls in parallel ([95dea4b](https://github.com/commercelayer/mfe-checkout/commit/95dea4ba7e5c2458d0025d13c0a8df36e7c5d576))

## [4.1.4](https://github.com/commercelayer/mfe-checkout/compare/v4.1.3...v4.1.4) (2023-10-20)


### Bug Fixes

* update selector for Klarna payment terms checkbox (german) ([efcb78f](https://github.com/commercelayer/mfe-checkout/commit/efcb78fe329bb91ec3df84e1df8ec5c3e1d8dfcb))

## [4.1.3](https://github.com/commercelayer/mfe-checkout/compare/v4.1.2...v4.1.3) (2023-10-19)


### Bug Fixes

* update all deps and types ([e061e98](https://github.com/commercelayer/mfe-checkout/commit/e061e985a8f106d18249dd68a19bc1d19ddbf2c2))

## [4.1.2](https://github.com/commercelayer/mfe-checkout/compare/v4.1.1...v4.1.2) (2023-10-13)


### Bug Fixes

* avoid losing focus on shipping method selection ([cfc2916](https://github.com/commercelayer/mfe-checkout/commit/cfc2916e33408e2937c144e787f9444de2ad49cd))

## [4.1.1](https://github.com/commercelayer/mfe-checkout/compare/v4.1.0...v4.1.1) (2023-10-09)


### Bug Fixes

* bump dependencies with vulnerabilities ([981f025](https://github.com/commercelayer/mfe-checkout/commit/981f0256cebc92323d8eb07d5b6b48507fad960a))
* new layout spacing and margins ([103cb12](https://github.com/commercelayer/mfe-checkout/commit/103cb12ac08be6a3a9af655e109f4e72c4af5e44))

# [4.1.0](https://github.com/commercelayer/mfe-checkout/compare/v4.0.15...v4.1.0) (2023-10-03)


### Features

* add native Klarna support ([93743be](https://github.com/commercelayer/mfe-checkout/commit/93743be0f8a4d049a352d6589631bc19488e21eb))

## [4.0.15](https://github.com/commercelayer/mfe-checkout/compare/v4.0.14...v4.0.15) (2023-09-29)


### Bug Fixes

* populate isGuest state based on the access token ([0b51d7d](https://github.com/commercelayer/mfe-checkout/commit/0b51d7de8522e3378c9d252dd0ddf12eb3911737))


### Performance Improvements

* avoid sync call for refreshing the order on opening ([e7707e5](https://github.com/commercelayer/mfe-checkout/commit/e7707e5ba67030954b575b11c8ab512e03837d02))

## [4.0.14](https://github.com/commercelayer/mfe-checkout/compare/v4.0.13...v4.0.14) (2023-09-13)


### Bug Fixes

* add support for External shipping method ([05963db](https://github.com/commercelayer/mfe-checkout/commit/05963dbd95dac3749770900078a6efae56482d58))
* enable stripe with latest `react-components` package ([64d8eee](https://github.com/commercelayer/mfe-checkout/commit/64d8eee27355e03b0f8d9688bb75dee538c5e5d5))
* Save addresses on wallet and update `react-components` to the latest version ([27f637a](https://github.com/commercelayer/mfe-checkout/commit/27f637ac4bb723e50093d15fed679739392760bd))

## [4.0.13](https://github.com/commercelayer/mfe-checkout/compare/v4.0.12...v4.0.13) (2023-08-23)


### Bug Fixes

* add support for crontab frequency ([551878c](https://github.com/commercelayer/mfe-checkout/commit/551878c89fbf65cd585531ab588f992207503a8f))
* display subscription frequency on summary ([6d43494](https://github.com/commercelayer/mfe-checkout/commit/6d434942a0ec5606c4c70b312dfc5e774f9ef0e6))

## [4.0.12](https://github.com/commercelayer/mfe-checkout/compare/v4.0.11...v4.0.12) (2023-07-25)


### Bug Fixes

* upgrade packages and fix klarna test ([c9bf491](https://github.com/commercelayer/mfe-checkout/commit/c9bf4911feaf380a6ee82af5ca5623a7ba7172cb))

## [4.0.11](https://github.com/commercelayer/mfe-checkout/compare/v4.0.10...v4.0.11) (2023-06-08)

### Performance Improvements

- upgrade `@commercelayer/sdk` and `@types/react` ([74ba7d9](https://github.com/commercelayer/mfe-checkout/commit/74ba7d9dc06ab1d7445e9a7d0edeed4d95b6432a))

## [4.0.10](https://github.com/commercelayer/mfe-checkout/compare/v4.0.9...v4.0.10) (2023-05-24)

### Bug Fixes

- add Italian and German translation for wire transfer description ([8a67548](https://github.com/commercelayer/mfe-checkout/commit/8a67548a7a260c22870f9b9e411a53ff117cc08f))

## [4.0.9](https://github.com/commercelayer/mfe-checkout/compare/v4.0.8...v4.0.9) (2023-05-09)

### Bug Fixes

- Updated German translations ([64adb2d](https://github.com/commercelayer/mfe-checkout/commit/64adb2df127004828d984c35443bc91f77761bde))

## [4.0.8](https://github.com/commercelayer/mfe-checkout/compare/v4.0.7...v4.0.8) (2023-05-04)

### Bug Fixes

- remove encrypted data from AdyenPayments ([21e7561](https://github.com/commercelayer/mfe-checkout/commit/21e7561b853d440dd35f547b73de6a8ce3889d8a))
- remove payment method price when free ([4106b0c](https://github.com/commercelayer/mfe-checkout/commit/4106b0c974bbf36d82f99f1f61cdfaaec6c0f3b2))
- update German translation on payment method ([3fd3b74](https://github.com/commercelayer/mfe-checkout/commit/3fd3b7456affae61e4148cc069e42b3d06a156e5))
- upgrade dependencies ([39bb6d7](https://github.com/commercelayer/mfe-checkout/commit/39bb6d78aedcd44fa45d97dbd740591bd229967a))

## [4.0.7](https://github.com/commercelayer/mfe-checkout/compare/v4.0.6...v4.0.7) (2023-03-22)

### Bug Fixes

- fix return to cart link ([5894e10](https://github.com/commercelayer/mfe-checkout/commit/5894e102ac1fae7292e1805d480d5396579672d8))

## [4.0.6](https://github.com/commercelayer/mfe-checkout/compare/v4.0.5...v4.0.6) (2023-03-20)

### Bug Fixes

- resolve favicon request error ([e5636cb](https://github.com/commercelayer/mfe-checkout/commit/e5636cb3fbcb9f063ebd9c31f0980c28a063c1d5))

## [4.0.5](https://github.com/commercelayer/mfe-checkout/compare/v4.0.4...v4.0.5) (2023-03-16)

### Bug Fixes

- upgrade to latest dependencies ([646945e](https://github.com/commercelayer/mfe-checkout/commit/646945e2bbe9d6550210524d8765da4716e39b56))

## [4.0.4](https://github.com/commercelayer/mfe-checkout/compare/v4.0.3...v4.0.4) (2023-03-09)

### Bug Fixes

- change structure for adyen tests with 3d secure ([290ae2c](https://github.com/commercelayer/mfe-checkout/commit/290ae2c2995010d035ee1fabde0143e3a4345f5d))

## [4.0.3](https://github.com/commercelayer/mfe-checkout/compare/v4.0.2...v4.0.3) (2023-03-09)

### Bug Fixes

- add `shortcut` attribute to favicon ([a80f2e3](https://github.com/commercelayer/mfe-checkout/commit/a80f2e322f421bcc01af46dd96d05e1df91672e8))
- add new relic per environment ([5c74bac](https://github.com/commercelayer/mfe-checkout/commit/5c74bac8e5ef08694d70afc495cf39b53b26ed01))

## [4.0.2](https://github.com/commercelayer/mfe-checkout/compare/v4.0.1...v4.0.2) (2023-03-02)

### Bug Fixes

- solve new relic issue for build on pipeline ([c86e68e](https://github.com/commercelayer/mfe-checkout/commit/c86e68e97d49e91429580bc47c1e2345dd1c6312))

## [4.0.1](https://github.com/commercelayer/mfe-checkout/compare/v4.0.0...v4.0.1) (2023-03-01)

### Bug Fixes

- set next build id to commit hash ([bbc3ce0](https://github.com/commercelayer/mfe-checkout/commit/bbc3ce0204594c622fdd2ebced32120f54e0f8cf))

# [4.0.0](https://github.com/commercelayer/mfe-checkout/compare/v3.0.1...v4.0.0) (2023-02-27)

### Bug Fixes

- Add Fragment component to avoid React 18 type errors ([f9d01b6](https://github.com/commercelayer/mfe-checkout/commit/f9d01b659bb9b4e5724fcb67e02a51caec50be26))
- Payments Adyen Klarna specs ([95ac15a](https://github.com/commercelayer/mfe-checkout/commit/95ac15aef9203dcc1d71edd27d864faa0bc4645d))
- Server side rendering error for react 18 ([63e92e3](https://github.com/commercelayer/mfe-checkout/commit/63e92e375d9e6234b66384513bf033c60950e35a))
- Set shipping step when a discount is removed ([e897820](https://github.com/commercelayer/mfe-checkout/commit/e897820b2a9befc1e9eaf557330d960bc7eb0ae6))

### Features

- Upgrade to React18 and implement new react component version ([2e9c7a2](https://github.com/commercelayer/mfe-checkout/commit/2e9c7a2672910ed2ebb63ce2e7e9a813fdcee1ee))
- Use React 18 ([0547a08](https://github.com/commercelayer/mfe-checkout/commit/0547a08e8de8a0ca04f4df8a1ad7ace112e02c29))

### Performance Improvements

- Get order from callback ([7dc936c](https://github.com/commercelayer/mfe-checkout/commit/7dc936ca2569954172fbeafe15398447dc346f9e))
- Get order resource by react-compenents callbacks ([e1f71d7](https://github.com/commercelayer/mfe-checkout/commit/e1f71d7f7a9e211170b50dca0565cc8b2d4ec127))
- Hide `external_payments` ([33e6059](https://github.com/commercelayer/mfe-checkout/commit/33e6059bca691785ec1254cbcef3be7b2ee6efd7))
- Rewrite provider functions ([8aeb2ea](https://github.com/commercelayer/mfe-checkout/commit/8aeb2ea8889e6ac1e26148febed6d1ccf4c36a1c))

### BREAKING CHANGES

- Starting from this major release of the Checkout application, we moved to React 18 and to version 4.x of Commerce Layer React Components

## [3.0.1](https://github.com/commercelayer/mfe-checkout/compare/v3.0.0...v3.0.1) (2023-02-01)

### Bug Fixes

- upgrade dependencies to latest version ([c77b169](https://github.com/commercelayer/mfe-checkout/commit/c77b169fcd8c0af745fe9cdec9da0479ec2b5c27))

# [3.0.0](https://github.com/commercelayer/mfe-checkout/compare/v2.0.6...v3.0.0) (2023-01-19)

### Bug Fixes

- rollback `adyen-web` package to be compatible with Adyen API v66 ([c4b7abf](https://github.com/commercelayer/mfe-checkout/commit/c4b7abfebd2f45101da83f51d3a3221d93682d1f))

### Features

- support Klarna on Adyen with Payment API v68 ([02a6912](https://github.com/commercelayer/mfe-checkout/commit/02a6912a1913ceb60d95559f4f7f92aa7ffab879))

### BREAKING CHANGES

- drop support for Adyen Payment API v66. Adyen payment gateway needs to be configured with v68 on Commerce Layer for the payments to be authorized successfully.

## [2.0.6](https://github.com/commercelayer/mfe-checkout/compare/v2.0.5...v2.0.6) (2023-01-16)

### Bug Fixes

- allow Adyen payment with a credit card that requires 3D Secure 2 authentication ([967ce9d](https://github.com/commercelayer/mfe-checkout/commit/967ce9dfd23efd2ecb45d3677471119c01fdb96a))

## [2.0.5](https://github.com/commercelayer/mfe-checkout/compare/v2.0.4...v2.0.5) (2023-01-09)

### Bug Fixes

- update dependencies to latest version ([0f671d1](https://github.com/commercelayer/mfe-checkout/commit/0f671d187d4690c818c47a6e560b8691ad59bb3d))

## [2.0.4](https://github.com/commercelayer/mfe-checkout/compare/v2.0.3...v2.0.4) (2022-10-14)

### Bug Fixes

- improve adyen drop-in integration ([6f1d3d9](https://github.com/commercelayer/mfe-checkout/commit/6f1d3d9f8d6ccacebca73180d8e076f72c126028))

## [2.0.3](https://github.com/commercelayer/mfe-checkout/compare/v2.0.2...v2.0.3) (2022-10-12)

### Bug Fixes

- improve authorization flow with Adyen drop-in ([90a0bb8](https://github.com/commercelayer/mfe-checkout/commit/90a0bb86cc7effa273540a950d07a1d776f72845))

## [2.0.2](https://github.com/commercelayer/mfe-checkout/compare/v2.0.1...v2.0.2) (2022-10-06)

### Bug Fixes

- add item_id to dataLayer for bundles ([ba991d2](https://github.com/commercelayer/mfe-checkout/commit/ba991d2b820c9665317ae219e7bfc10347d5745b))
- keep customer address selected after delivery step ([8c3ae14](https://github.com/commercelayer/mfe-checkout/commit/8c3ae14ea0f7ca985f022c0607862042c776bf2e))

## [2.0.1](https://github.com/commercelayer/mfe-checkout/compare/v2.0.0...v2.0.1) (2022-09-21)

### Bug Fixes

- Authorization calls on Adyen dropin ([d5fe2da](https://github.com/commercelayer/mfe-checkout/commit/d5fe2dad008b45257e5bab8a25667caa67189c60))

# [2.0.0](https://github.com/commercelayer/mfe-checkout/compare/v1.10.0...v2.0.0) (2022-09-15)

### Features

- switch Checkout to a single page application ([4ed5566](https://github.com/commercelayer/mfe-checkout/commit/4ed556624051fb30fc4f6d2fd0b2d7b702b2cbba))
- switch to pnpm package manager ([1ef9bc6](https://github.com/commercelayer/mfe-checkout/commit/1ef9bc68f7881104b8e2fa6c1290f32901e0d666)), closes [#277](https://github.com/commercelayer/mfe-checkout/issues/277)

### BREAKING CHANGES

- starting from this release only pnpm will be allowed as package manager
- Checkout is now a single page application using react-router-dom

Starting from this release Checkout Application doesn’t require anymore hosting with Nodejs capabilities. Instead of building the project it is required to export it using the command `yarn export`. It is possible to test it on local environment using `yarn serve` command.

# [1.10.0](https://github.com/commercelayer/mfe-checkout/compare/v1.9.0...v1.10.0) (2022-08-25)

### Features

- autoselect payment method if only one available in the market ([c6bb966](https://github.com/commercelayer/mfe-checkout/commit/c6bb9664eec8d00815bb898f2ad25fc62b1fcdf0))

# [1.9.0](https://github.com/commercelayer/mfe-checkout/compare/v1.8.4...v1.9.0) (2022-08-11)

### Bug Fixes

- remove error for customer wallet from order summary ([5aac2f4](https://github.com/commercelayer/mfe-checkout/commit/5aac2f48110b2f9cde5006569c08c0074f73a7a6))
- sync JWT with local storage before calling settings endpoint ([fabd92f](https://github.com/commercelayer/mfe-checkout/commit/fabd92fa7a95f9764c7f88c33d9ec8cb785a45f2))

### Features

- add payment methods support to Adyen gateway (Klarna and PayPal) ([357ae68](https://github.com/commercelayer/mfe-checkout/commit/357ae681ceca7e4f3ecd85810ac956ccf5ed3dcf))

## [1.8.4](https://github.com/commercelayer/mfe-checkout/compare/v1.8.3...v1.8.4) (2022-08-02)

### Performance Improvements

- improve GTM provider reducing API calls ([075424d](https://github.com/commercelayer/mfe-checkout/commit/075424d12e75626cfd724f291f3e8d9acf908dda))

## [1.8.3](https://github.com/commercelayer/mfe-checkout/compare/v1.8.2...v1.8.3) (2022-07-25)

### Bug Fixes

- force check slug variable on forked checkout ([7d73126](https://github.com/commercelayer/mfe-checkout/commit/7d73126453ee1d7bbfc324311e46c487548ffacd))

## [1.8.2](https://github.com/commercelayer/mfe-checkout/compare/v1.8.1...v1.8.2) (2022-07-14)

### Bug Fixes

- fire GTM add_shipping_info event with autoselect shipping method ([bfa55a5](https://github.com/commercelayer/mfe-checkout/commit/bfa55a5a40a9217ce03b6f8db6c5917ef3f778df))

## [1.8.1](https://github.com/commercelayer/mfe-checkout/compare/v1.8.0...v1.8.1) (2022-06-29)

### Bug Fixes

- count free items as line items ([04c06ce](https://github.com/commercelayer/mfe-checkout/commit/04c06ce2033ac1b88b79839fc672301e13ce9d76))

# [1.8.0](https://github.com/commercelayer/mfe-checkout/compare/v1.7.7...v1.8.0) (2022-06-16)

### Features

- add German translations ([121bd05](https://github.com/commercelayer/mfe-checkout/commit/121bd058501629092e569a1e46d70289836ef69b))

## [1.7.7](https://github.com/commercelayer/mfe-checkout/compare/v1.7.6...v1.7.7) (2022-06-08)

### Bug Fixes

- thank you page with data on page reload ([bcd74c9](https://github.com/commercelayer/mfe-checkout/commit/bcd74c9910a7f35e2b64e7f4a6d23977805707a0))
- use group selector on payment cards ([d5dad66](https://github.com/commercelayer/mfe-checkout/commit/d5dad667dff2de0e82db01adf73500cf63cebaf0))

## [1.7.6](https://github.com/commercelayer/mfe-checkout/compare/v1.7.5...v1.7.6) (2022-05-31)

### Bug Fixes

- adjust padding on message and btn on thankyou page ([392d191](https://github.com/commercelayer/mfe-checkout/commit/392d1917f99c5a2737cb405e69fdf13293836b3c))
- checkout on scenarios with free SKUs ([ae0fcd5](https://github.com/commercelayer/mfe-checkout/commit/ae0fcd58e61449f0931dd49471f7df159ce0e61b))
- disable place order button on mobile ([1a2c827](https://github.com/commercelayer/mfe-checkout/commit/1a2c8275fae1089d1803f3f4aaab7cfc7023e4bd))
- display stock transfer as stock line items ([2ed84b6](https://github.com/commercelayer/mfe-checkout/commit/2ed84b629b8b7893939b92eaae128458744808f5))
- remove empty div on active payment card ([f2690d6](https://github.com/commercelayer/mfe-checkout/commit/f2690d66902e3b1fb65d8d1a5a3112009bfe9afa))
- remove gift card from order summary when is used ([c2f5a3f](https://github.com/commercelayer/mfe-checkout/commit/c2f5a3ffd9b9f97ea9862c123dd0163a4d94544b))
- Remove react console error from error children ([6d18da4](https://github.com/commercelayer/mfe-checkout/commit/6d18da4f3ee205605766d6837f3fa85867793a14))
- set payment required applying or removing gift card on each step ([4312fcc](https://github.com/commercelayer/mfe-checkout/commit/4312fcc9fa8415943bfc4d7aa8a38dc47035cada))

### Performance Improvements

- using fetchOrder callback to get updated order from OrderContainer ([d7e66ca](https://github.com/commercelayer/mfe-checkout/commit/d7e66ca019fbb563a8425b5193c02ea7c5b3183b))

## [1.7.5](https://github.com/commercelayer/mfe-checkout/compare/v1.7.4...v1.7.5) (2022-05-11)

### Bug Fixes

- full width btn on thank you page for mobile ([dfebf8a](https://github.com/commercelayer/mfe-checkout/commit/dfebf8a876fb579911a05a9efe019c95397a2fb1))

## [1.7.4](https://github.com/commercelayer/mfe-checkout/compare/v1.7.3...v1.7.4) (2022-05-11)

### Bug Fixes

- solve a safari issue with disabled button in safari ([b8aa1fd](https://github.com/commercelayer/mfe-checkout/commit/b8aa1fda9e404ee1e60642b7de018c568c89336d))

## [1.7.3](https://github.com/commercelayer/mfe-checkout/compare/v1.7.2...v1.7.3) (2022-05-11)

### Bug Fixes

- allow removing or adding coupon returning from an external payment gateway page (PayPal, checkout.com) ([213134c](https://github.com/commercelayer/mfe-checkout/commit/213134c4953dd28d3bd7857c191df68940403721))
- shipping method selection for SKU with no tracking stock ([73bb1f0](https://github.com/commercelayer/mfe-checkout/commit/73bb1f0d164c62e5e2e7274f1f0806f10d41eecc))
- use available shipping method for shipments ([4317e02](https://github.com/commercelayer/mfe-checkout/commit/4317e0233c2219b97d2c13b7b7a1a025cd712049))

## [1.7.2](https://github.com/commercelayer/mfe-checkout/compare/v1.7.1...v1.7.2) (2022-05-09)

### Bug Fixes

- remove unit price in order summary ([573ec70](https://github.com/commercelayer/mfe-checkout/commit/573ec700114ff964f20b50487d507cebc57f76d0))

## [1.7.1](https://github.com/commercelayer/mfe-checkout/compare/v1.7.0...v1.7.1) (2022-05-05)

### Bug Fixes

- avoid double payment intent creation ([fd34f7e](https://github.com/commercelayer/mfe-checkout/commit/fd34f7e2a1c0f629806dfc924374e3b80dea14e7))
- use new component for stock transfer ([4b2cc89](https://github.com/commercelayer/mfe-checkout/commit/4b2cc89418c10abc8c05fa95af5d1caeb44cd8ae))

# [1.7.0](https://github.com/commercelayer/mfe-checkout/compare/v1.6.0...v1.7.0) (2022-05-03)

### Bug Fixes

- avoid uppercasing coupon once applied ([06f51ca](https://github.com/commercelayer/mfe-checkout/commit/06f51caee4ef54b4f36c2af2d4f80c46ea63b2b4))
- Clean braintree errors on coupon section ([78a9718](https://github.com/commercelayer/mfe-checkout/commit/78a97182d7dd5ec492dc540df2bbbc7863610595))
- Hide `customer_email` error on coupon code ([dac90f4](https://github.com/commercelayer/mfe-checkout/commit/dac90f4404d31fca545d04ad593498fb5d229456))
- keep line_2 field optional on touch ([f28becf](https://github.com/commercelayer/mfe-checkout/commit/f28becfc3d4bd3a7df572512866750e6626eb987))
- lineItem options style refactored ([9ca5ecd](https://github.com/commercelayer/mfe-checkout/commit/9ca5ecdbf6ce63f9f59bd4244af9057c3d804276))
- remove error if coupon input is cleared ([3c1316c](https://github.com/commercelayer/mfe-checkout/commit/3c1316c76d2c2749ceedf95f9fedd743e34f755e))
- remove price from delivery step ([fcda199](https://github.com/commercelayer/mfe-checkout/commit/fcda19973fdcc7c88aed21645c38b6f3fac4b9ee))
- select and use customer payment source ([9a4b0ef](https://github.com/commercelayer/mfe-checkout/commit/9a4b0efdd6b77344d8c7c37171b56ca6fd1265e4))

### Features

- add checkout.com session after return from 3ds ([a8d3496](https://github.com/commercelayer/mfe-checkout/commit/a8d349601e84347a672344827b94956fe7ab1939))
- add coupon and gift card errors ([6d8365f](https://github.com/commercelayer/mfe-checkout/commit/6d8365fdc75c0a2e3def46518fd82acc75bc8b7e))
- add retry for timeout in api/settings and keep url if failing on error page ([4e6cc5f](https://github.com/commercelayer/mfe-checkout/commit/4e6cc5f09d782a0c7cde6f504a6bbdf6a41fd591))
- allow coupon and gift card on the same order ([87b853e](https://github.com/commercelayer/mfe-checkout/commit/87b853e69a9e9dd7c590930e23196c649b78010a))
- Checkout dot com form customization ([6403eeb](https://github.com/commercelayer/mfe-checkout/commit/6403eeb1813bf0839a3cc0acfce24cba4b1271b5))
- save accessToken in local storage for Paypal and checkout.com return ([1052001](https://github.com/commercelayer/mfe-checkout/commit/1052001c7f024e88b6e19b665e63076167237ec3))

# [1.6.0](https://github.com/commercelayer/mfe-checkout/compare/v1.5.0...v1.6.0) (2022-03-28)

### Bug Fixes

- improve tax included or not in order summary ([2a0acdd](https://github.com/commercelayer/mfe-checkout/commit/2a0acdd15bbbb0cd129fa68327dad131edfc4ba9))

### Features

- add return to cart link below summary if present on order ([623d5ef](https://github.com/commercelayer/mfe-checkout/commit/623d5ef8d92a4795545b03d28b9c36e217100a76))

# [1.5.0](https://github.com/commercelayer/mfe-checkout/compare/v1.4.3...v1.5.0) (2022-03-17)

### Bug Fixes

- autoselect shipping method if only one available ([8694fba](https://github.com/commercelayer/mfe-checkout/commit/8694fba63597aedf54179175c64d2c9422da8400))
- avoid to show remove coupon and giftcard link on thankyou page ([71b0e4a](https://github.com/commercelayer/mfe-checkout/commit/71b0e4ad92548753d2d7a7fe9367f958ec282508))
- check for customer email if addresses already present ([a6e1a30](https://github.com/commercelayer/mfe-checkout/commit/a6e1a30c951da54ecb1b6ae7c9b9aeeb2d7dd093))
- compact duplicated errors ([2f2de65](https://github.com/commercelayer/mfe-checkout/commit/2f2de654e20ae00054fbb00e6ac13f27e2ea2338))
- open step from accordion if previous step completed ([555bfb1](https://github.com/commercelayer/mfe-checkout/commit/555bfb14f471233c87c17d82772ef0f27cc7117d))
- shipping summary same height ([03bec6c](https://github.com/commercelayer/mfe-checkout/commit/03bec6c5656f476f6291a4aa8fc20de77583aeb4))
- update ship to different address status on save ([104a15b](https://github.com/commercelayer/mfe-checkout/commit/104a15bff6aa269b6e6b40bcbcd5aa95caba6101))

### Features

- add price for item with quantity gt 1 ([c528d3d](https://github.com/commercelayer/mfe-checkout/commit/c528d3d08d95094132fcde3b73ee149aa2abe28f))

### Performance Improvements

- add DC to US states list ([3f399a4](https://github.com/commercelayer/mfe-checkout/commit/3f399a456a7001434f0b11e4e09ad4ab03cdbf34))
- switch general state to use reducer approach ([db7baa6](https://github.com/commercelayer/mfe-checkout/commit/db7baa6634307020a314496718080df722397f91))

## [1.4.3](https://github.com/commercelayer/mfe-checkout/compare/v1.4.2...v1.4.3) (2022-03-03)

### Bug Fixes

- enable automatic place order for PayPal ([c75c878](https://github.com/commercelayer/mfe-checkout/commit/c75c87849383c302207be203e04a88675d877480))

## [1.4.2](https://github.com/commercelayer/mfe-checkout/compare/v1.4.1...v1.4.2) (2022-02-25)

### Bug Fixes

- avoid resetting payment_method on paypal return ([9b0c775](https://github.com/commercelayer/mfe-checkout/commit/9b0c7752b4bcee856fd5b4b584d2aa27201c5f4d))

## [1.4.1](https://github.com/commercelayer/mfe-checkout/compare/v1.4.0...v1.4.1) (2022-02-25)

### Bug Fixes

- nullify payment method with refresh if present ([5efa1a8](https://github.com/commercelayer/mfe-checkout/commit/5efa1a8b994fac5662c04e921a83522d839bde91))

# [1.4.0](https://github.com/commercelayer/mfe-checkout/compare/v1.3.0...v1.4.0) (2022-02-21)

### Bug Fixes

- bump react components for email validation fix ([3f4b163](https://github.com/commercelayer/mfe-checkout/commit/3f4b163886bcc297af4ad04f279f02909af038ed))
- keep T&C checkbox on top ([0485a3c](https://github.com/commercelayer/mfe-checkout/commit/0485a3ce18b4d914bce11c9b399c27e59b9d4519))
- remove auto-fill background on input fields ([76d021d](https://github.com/commercelayer/mfe-checkout/commit/76d021df9a90d15e7155920dd4145604744b7d1b))
- remove blank spaces from support phone ([4c5a15a](https://github.com/commercelayer/mfe-checkout/commit/4c5a15a7a9c192e4576be6f8d5abe5495dd349c9))
- support mail and phone clickable on mobile ([37f2d31](https://github.com/commercelayer/mfe-checkout/commit/37f2d314dd03fbd26b052c65b30ab9bb46a5412d))

### Features

- add logic to set gtm id based on test mode ([7a6db70](https://github.com/commercelayer/mfe-checkout/commit/7a6db701313328a71d82c011e9cce04405b4f8ce))
- new official CL color palette ([bf3568a](https://github.com/commercelayer/mfe-checkout/commit/bf3568ac516e632fae3349cac20626e5938913c2))

# [1.3.0](https://github.com/commercelayer/mfe-checkout/compare/v1.2.0...v1.3.0) (2022-02-07)

### Bug Fixes

- avoid form rings cut off ([8ae9edc](https://github.com/commercelayer/mfe-checkout/commit/8ae9edc3974c4e556002e1933a969de2ec2bb60a))
- enable tailwind base styles ([e2836b8](https://github.com/commercelayer/mfe-checkout/commit/e2836b883b2b4941fb05db0a5cb2abb4a40783e6))
- remove error below payment if not available coupon ([8b59f52](https://github.com/commercelayer/mfe-checkout/commit/8b59f525aa8d40a2bebbf7e37bdada053be648c7))
- remove useless call for coupon calculations ([bfba97e](https://github.com/commercelayer/mfe-checkout/commit/bfba97e1ac86aa86f99c5b58b02af7457e73ecd8))
- styling shipping_address_country_code select when locked ([1800bde](https://github.com/commercelayer/mfe-checkout/commit/1800bde5882c1f71c87ddf22a7bb1efae4668fa8))
- tailwind3 unnecessary classes ([82c23a5](https://github.com/commercelayer/mfe-checkout/commit/82c23a5667fcbff55fe26c338f33903f9d96039f))

### Features

- improve order with shipping country code lock ([54171b7](https://github.com/commercelayer/mfe-checkout/commit/54171b781f910ff27f8cb132489eb58f2b9db61a))
- improve order with shipping country code lock ([f45ad5d](https://github.com/commercelayer/mfe-checkout/commit/f45ad5d64f285cb919dfa9e011c92b665fdd55cc))

# [1.2.0](https://github.com/commercelayer/mfe-checkout/compare/v1.1.0...v1.2.0) (2022-01-25)

### Bug Fixes

- add props for line items count ([9fe6148](https://github.com/commercelayer/mfe-checkout/commit/9fe61481546bf60c4ea67defd1ac156944490436))
- address card grows into empty space ([704c7a3](https://github.com/commercelayer/mfe-checkout/commit/704c7a3377444690a3a898e4196f91d0af477442))
- change type for customer address card ([50a7b7b](https://github.com/commercelayer/mfe-checkout/commit/50a7b7b2b31d6f58f43cbc319c401b0d3518e30c))

### Features

- add components to step complete ([3a1312d](https://github.com/commercelayer/mfe-checkout/commit/3a1312dcfdfc70e572df13ef9ac1e0f81caf2df9))
- add wire transfer translation and refactor ([934d545](https://github.com/commercelayer/mfe-checkout/commit/934d545c6b66dbd78898e2eaf4b075b3b6bbf8a9))
- improve thank you with translations, free payment, no ship ([5ceb3cc](https://github.com/commercelayer/mfe-checkout/commit/5ceb3cc5162136dd73b494c50ba88065b29e30e3))
- New thank you page layout ([cc700ac](https://github.com/commercelayer/mfe-checkout/commit/cc700ace4ecedfda70e922a31eeeba62720dae30))
- order recap on thank you page ([e36a544](https://github.com/commercelayer/mfe-checkout/commit/e36a544d37815d8ddc4d09dad9c2b6cc90a00647))

### Performance Improvements

- speed up checkout bootstrap ([b375f19](https://github.com/commercelayer/mfe-checkout/commit/b375f19687598e7ab9bca42799003f8b57b10f4f))
- upgrade to react-components v3 without cities.json ([ed3e3bf](https://github.com/commercelayer/mfe-checkout/commit/ed3e3bf4f009a44f46f89747fd0889129138d754))

# [1.1.0](https://github.com/commercelayer/mfe-checkout/compare/v1.0.1...v1.1.0) (2022-01-18)

### Bug Fixes

- avoid checkout error when refreshing quickly ([9955768](https://github.com/commercelayer/mfe-checkout/commit/9955768b75f4d54a88b30465fc0724cdc99b59cc))
- checkout an order with only bundles ([7435acc](https://github.com/commercelayer/mfe-checkout/commit/7435acc11102d6235d20242c58a42482c51cc243))
- ignore build error in test files ([1ab6dbf](https://github.com/commercelayer/mfe-checkout/commit/1ab6dbf6fee77ee3f18aaa0cea9103bfcc234b43))
- show multiple bundles on the same order ([8219cfb](https://github.com/commercelayer/mfe-checkout/commit/8219cfb30c2990bc2b225c2c65134f19f53a87a1))

### Features

- add support to bundles ([f48b2e1](https://github.com/commercelayer/mfe-checkout/commit/f48b2e12285fc066f3c0f897fd6cdacd9a2ccdf4))

## [1.0.1](https://github.com/commercelayer/mfe-checkout/compare/v1.0.0...v1.0.1) (2021-12-31)

### Bug Fixes

- Slug control is actived when the checkout is hosted by Commerce Layer ([b0c6ec7](https://github.com/commercelayer/mfe-checkout/commit/b0c6ec789ddcd130bd7c65ad56a70d401a6aa048))

# 1.0.0 (2021-12-29)

### Bug Fixes

- add isShipmentRequired to OrderSummary to check ShippingAmount visibility ([d9b18c3](https://github.com/commercelayer/mfe-checkout/commit/d9b18c32b537a21e132b035612788a981ebc9726))
- badge logic ([337dd7e](https://github.com/commercelayer/mfe-checkout/commit/337dd7ed34b9455be8c2380431d3ea990214d66e))
- Braintree styles ([faa01a6](https://github.com/commercelayer/mfe-checkout/commit/faa01a6512cf14a9036891973e0e2b35680c3671))
- customer address duplicate ([1f58d02](https://github.com/commercelayer/mfe-checkout/commit/1f58d02efa43fa8b10f74fc7612e2dac49ccc0b2))
- customer form/addresses animation ([7892d80](https://github.com/commercelayer/mfe-checkout/commit/7892d809f9568b0b0193547d91c4001f25946799))
- deliveryLeadTime prop ([a628057](https://github.com/commercelayer/mfe-checkout/commit/a628057a8ea7b52289b63ff2533c9ed7b140791e))
- Development by localhost ([d9c2eb5](https://github.com/commercelayer/mfe-checkout/commit/d9c2eb57a7c51d88c996531077c9dd7279ff22c8))
- disable address button if customer email is empty ([ef8c41b](https://github.com/commercelayer/mfe-checkout/commit/ef8c41b2cd5a870d7c7cd0a76d093851e7356b3f))
- domain to commercelayer sdk ([0091e23](https://github.com/commercelayer/mfe-checkout/commit/0091e231fa51a86bd081eca9c5550cde8463a4e9))
- Footer & Place order position ([b866dc3](https://github.com/commercelayer/mfe-checkout/commit/b866dc3ed6ba65b099896199bd2ac037dff52c7e))
- Footer margin ([411441a](https://github.com/commercelayer/mfe-checkout/commit/411441a93024561c2925cb477ba0b53717615f24))
- footer mobile ([8b8da0c](https://github.com/commercelayer/mfe-checkout/commit/8b8da0c676efc3205e6689773db79e8bf1a8e3ea))
- footer mobile ([a875606](https://github.com/commercelayer/mfe-checkout/commit/a87560605c59eac622d82b8145f27a93aa0d227d))
- Footer prop ([ed05517](https://github.com/commercelayer/mfe-checkout/commit/ed0551759a2fa45ea848ee230732c836ad227660))
- input class with shadow fill plugin ([f3d86fc](https://github.com/commercelayer/mfe-checkout/commit/f3d86fc8561e43734acfb639b82b01e9e1b73668))
- label for state and country inputs ([12a1841](https://github.com/commercelayer/mfe-checkout/commit/12a18413d76e0daf90c3f0483da79442dda7eca8))
- multple errors for the same field and temporarily add scroll from the customer step to delivery step when save address ([0345d40](https://github.com/commercelayer/mfe-checkout/commit/0345d40892fa9f7ac97457b461c878e1cc088581))
- Node engine version ([667ffeb](https://github.com/commercelayer/mfe-checkout/commit/667ffebc56187188e26205be44dfc5981f03cff2))
- order test ([f9057b9](https://github.com/commercelayer/mfe-checkout/commit/f9057b9bdf21315cc48e6106c04264705e01ee20))
- payment test ([d82901d](https://github.com/commercelayer/mfe-checkout/commit/d82901d44bd9b8ad2406917eb728715dcba8f286))
- paypal working returning url ([33e14d2](https://github.com/commercelayer/mfe-checkout/commit/33e14d266f5706c549cbfcba509586378c272059))
- place order button mobile ([af1f139](https://github.com/commercelayer/mfe-checkout/commit/af1f139a72ead46a0e3eae095dfeb89f43d0199b))
- prevent click on accordion if step not activable ([2a299eb](https://github.com/commercelayer/mfe-checkout/commit/2a299eb7e79ddce81be604346978cd2a5456c9ec))
- props ([718297a](https://github.com/commercelayer/mfe-checkout/commit/718297a8c47b02f668230486570155514f51397c))
- province label and sorting ([ae0457d](https://github.com/commercelayer/mfe-checkout/commit/ae0457dc1902602d703344c996981bdc84a9bcf6))
- remove adjustments from GTM provider ([5945d61](https://github.com/commercelayer/mfe-checkout/commit/5945d61dbe8b914ca0b7f67b85583f2884f5ad20))
- remove as to prop ([286c66e](https://github.com/commercelayer/mfe-checkout/commit/286c66ed1b577e43e7e47c97e322b367bdfe5c35))
- shadow-inner for state input ([759bc3c](https://github.com/commercelayer/mfe-checkout/commit/759bc3cf5513057a56a361aabcd90883e29b7805))
- step flow ([d113c5e](https://github.com/commercelayer/mfe-checkout/commit/d113c5e3515403f884895dc5eadf613adebf56fd))
- test ([11208f3](https://github.com/commercelayer/mfe-checkout/commit/11208f3c16d515876555ee44e0bb2052819b161f))
- test and @commercelayer/react-components ([51f7e00](https://github.com/commercelayer/mfe-checkout/commit/51f7e0022af8eefd1ef9ac0a45a38c09f3b82614))
- Tests ([a298cab](https://github.com/commercelayer/mfe-checkout/commit/a298cab119fe2e0f62146942f9bb155722795900))
- update select and input for state ([9202b75](https://github.com/commercelayer/mfe-checkout/commit/9202b7587dd903164a532b37efd9342d61c45131))
- use new props and fix autofill shadow only for webkit ([901fc40](https://github.com/commercelayer/mfe-checkout/commit/901fc405bb808ef8a82603f6b804cfb82b323afe))

### Features

- add cache control and remove timestamp to api ([bfa2ea6](https://github.com/commercelayer/mfe-checkout/commit/bfa2ea67c7b6129cf29cd4c9a9c05aa60f84586e))
- add condition deliveryLeadTime and fix tests ([c74affd](https://github.com/commercelayer/mfe-checkout/commit/c74affd80865994de146e4bb85dc92a0fc859f85))
- add headlessui ([c5f25b7](https://github.com/commercelayer/mfe-checkout/commit/c5f25b7417e45fc1e6d1976ae46b9a801fb6467a))
- add mount form state ([0f4c8bc](https://github.com/commercelayer/mfe-checkout/commit/0f4c8bcd03b02965b2a67148224896c8f4ce513b))
- add payment accordion message when amount zero, add case shipping not required the step not visible, fix when shipping amount is zero not visible to recap, add getStepNumber and fix test ([8085ab3](https://github.com/commercelayer/mfe-checkout/commit/8085ab32e1f23a54a057dd80a017f959ac5206d4))
- add prop isActive to StepPlaceOrder ([516bb31](https://github.com/commercelayer/mfe-checkout/commit/516bb3174a463e099a684d48339cf3004e2492c2))
- add refetchShipments ([946d2fc](https://github.com/commercelayer/mfe-checkout/commit/946d2fc548a924d789d6ff21df2e0b643143d6f7))
- add sdk ([0ada2d2](https://github.com/commercelayer/mfe-checkout/commit/0ada2d2d1e492a8472763d6e409148b7a23f1bf5))
- add style to shipping title ([3c6fe35](https://github.com/commercelayer/mfe-checkout/commit/3c6fe359b891288ef2e66598e0a0a1708aeb85b6))
- add tax included ([519ddce](https://github.com/commercelayer/mfe-checkout/commit/519ddce72736e4d4a358ba06818d6f4ec55c1819))
- adjustment ([0c82d8d](https://github.com/commercelayer/mfe-checkout/commit/0c82d8d9dc4f49817dfd538af0a34d877bab7b66))
- autorefresh condition ([9617e98](https://github.com/commercelayer/mfe-checkout/commit/9617e98cea984ad0660edaf7c5cd1d21869826ed))
- change customer step header information and fix test ([65b441a](https://github.com/commercelayer/mfe-checkout/commit/65b441a484467c13f3d3cecc75317bb529d24a43))
- fix summary shipping and tax ([daddf81](https://github.com/commercelayer/mfe-checkout/commit/daddf8165b724a51e8f21a7cfd0d0bde9be5b69c))
- link button mobile ([defada7](https://github.com/commercelayer/mfe-checkout/commit/defada76d9af6c9e830dd69444bd71c3fee5d770))
- new address form bottom component ([76c0c91](https://github.com/commercelayer/mfe-checkout/commit/76c0c91779eb0f6eb2671bd85d44673ec5b3b514))
- next V12 ([2674bef](https://github.com/commercelayer/mfe-checkout/commit/2674befff695b615bada7db4bdd2c8cb3f9cac2d))
- place order button visible only when activeStep is Complete ([e84445e](https://github.com/commercelayer/mfe-checkout/commit/e84445eb90d14d6509fde5ed70667cba1f17e2c9))
- remove mobile check scroll form ([6757045](https://github.com/commercelayer/mfe-checkout/commit/6757045c9ecfa03c960388c90e37aeef73c9c81f))
- remove prop footer to layout ([a60abd2](https://github.com/commercelayer/mfe-checkout/commit/a60abd291209bc60c8faea336c8911091dcd328a))
- scroll form mobile only ([6bac39f](https://github.com/commercelayer/mfe-checkout/commit/6bac39f314c6f12a8851aefef0d4cb707dd64d0a))
- show place order button always on mobile ([2749290](https://github.com/commercelayer/mfe-checkout/commit/2749290a53fbe84a11db0ceff03c6a6ebdf44e4a))
- step shipment information when there is only one shipment and fix tests ([3fc2a9e](https://github.com/commercelayer/mfe-checkout/commit/3fc2a9e11bd1c53058185e9baff1ae59dea841fd))
- sticky button & footer mobile/desktop ([77e6701](https://github.com/commercelayer/mfe-checkout/commit/77e6701de1f5f7d73c0c7fd9354dd671af47f962))
- upgrade @commercelayer/react-components ([82719a2](https://github.com/commercelayer/mfe-checkout/commit/82719a24cc7336927f60f2046747c77498ef74c1))
- upgrade react-components ([c54213e](https://github.com/commercelayer/mfe-checkout/commit/c54213e73ec517c1b5e97565d372333ab6c1013a))
- upgrade react-components ([8070fd8](https://github.com/commercelayer/mfe-checkout/commit/8070fd89b143ba7443de68e7f0b93467540d7b69))
- upgrade SDK and react-components ([1b779ae](https://github.com/commercelayer/mfe-checkout/commit/1b779aeacd1e590ac631f282eb10955672fdfe69))

### Performance Improvements

- build [orderId] first load ([1fffb87](https://github.com/commercelayer/mfe-checkout/commit/1fffb87d47e78212bd6aa9ac14177c968ba40665))
- decrease loading time by using dynamic imports ([edeee07](https://github.com/commercelayer/mfe-checkout/commit/edeee0742cc00f2690f4b0f2b81d0e756df59533))

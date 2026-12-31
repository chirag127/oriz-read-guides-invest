---
title: "P2P lending returns: from the quoted coupon to cash you actually receive"
description: "Understand cash-flow timing, fees, losses and recoveries before comparing a P2P loan's quoted interest rate with a lender's realised return."
slug: p2p-net-returns-losses
hub: invest
category: gold-and-alternatives
subcategory: p2p-lending
tags: [p2p-lending, returns, cash-flow, losses, fees]
type: supporting
contentKind: guide
level: intermediate
series: {id: p2p-lending, title: P2P lending from basics to due diligence, order: 6}
tldr: "A loan's coupon is not the lender's realised return. Track actual dated contributions, principal and interest received, fees, losses and later recoveries; cash waiting to be lent and withdrawal restrictions matter too. Platform profit is a different number."
author: Chirag Singhal
published: 2026-12-31
updated: 2026-12-31
lastChecked: 2026-12-31
ymyl: true
sensitive: false
sources:
  - https://rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12934
  - https://www.fca.org.uk/publication/policy/ps19-14.pdf
  - https://www.sec.gov/Archives/edgar/data/1409970/000140997026000018/lc-20251231.htm
---

> [!WARNING]
> **Not investment or tax advice**
>
> P2P loans can lose part or all of your principal, and a projected return is not a promise. The examples below are hypothetical, not platform results. This guide checks the cited regulatory and company documents, not the performance of any current offering.

## Coupon, cash and return are different

Peer-to-peer (P2P) lending connects lenders with borrowers through an intermediary. A **coupon** is the loan's stated interest rate; it describes interest under the contract, not what a lender will ultimately earn. Actual payments can be late or missed, principal can be lost, and fees can reduce receipts. A return is meaningful only with a specified amount, period and set of cash flows.

A platform's target or expected return is a forecast, not a realised result. The UK's [FCA policy statement PS19/14, paragraph 2.36](https://www.fca.org.uk/publication/policy/ps19-14.pdf) discusses disclosing actual returns alongside targets and actual and expected defaults by risk category. Those UK disclosure requirements are not a substitute for checking the rules governing an Indian offering.

## A one-year illustration

Assume one hypothetical loan, no interim cash flows, no taxes, and a one-year holding period. The lender pays ₹10,000 at the start. The coupon is 12% a year on that initial principal. At exactly year-end, the lender receives the full ₹1,200 of contracted interest but only ₹9,000 of principal; the other ₹1,000 is lost with no later recovery. A ₹100 fee is paid at year-end. These assumptions are deliberately simple; real amortising loans usually have many payments and interest may also go unpaid.

| Cash flow | Start | End of year |
| --- | ---: | ---: |
| Lender contribution | −₹10,000 | — |
| Principal returned | — | +₹9,000 |
| Interest received | — | +₹1,200 |
| Fee paid | — | −₹100 |
| Net cash flow | −₹10,000 | +₹10,100 |

The realised gain is ₹100, or **1% of the initial ₹10,000 for that year**, before tax and inflation. The 12% coupon is not a 12% realised return. If ₹500 of the lost principal is recovered later, it is a separate later cash inflow; it changes the eventual result, but not the cash received by the original year-end. The timing matters when comparing annualised returns.

## Follow the actual money

Keep a dated ledger of money paid in and money received: principal repayments, interest, separately charged fees, and recoveries. A payment of principal is a return of money lent, not interest income. A missed payment is not automatically a final loss: later recoveries may reduce it, sometimes after costs. Conversely, accrued interest shown on a dashboard is not cash received.

For a completed loan, total cash in minus total cash out gives the gain or loss in rupees. For several dated cash flows, a **money-weighted annualised return** such as XIRR can account for their timing. Enter outflows as negative and receipts as positive, use actual dates, and label the start and end of the measurement. A single annualised figure can still conceal defaults, fees or an inability to withdraw. If loans remain outstanding, a realised-only calculation is incomplete; any valuation of unpaid principal or expected recovery is an assumption, not received cash. Show it separately.

Decide the boundary before comparing figures. A loan-level return starts when that loan is funded; an account-level return can also include cash waiting to be matched, cash awaiting withdrawal and account-level charges. A rate calculated only on money deployed in loans can exceed the return on the full amount committed to the account. Do not assume repaid principal is immediately reinvested at the same rate or can be withdrawn on demand. Inflation and any applicable taxes can further change what the lender keeps; tax treatment depends on circumstances and is outside this guide.

## The platform's profit is not your return

The intermediary may receive fees even when a lender's loans perform differently. Its expenses, other businesses, funding and balance sheet also affect its profit. For an example of this distinction—not a recommendation or evidence of a current retail marketplace—the [LendingClub 2025 annual report](https://www.sec.gov/Archives/edgar/data/1409970/000140997026000018/lc-20251231.htm) describes a digital marketplace bank with origination and servicing fees, loan sales and retained loans. Its corporate financial results do not measure an individual lender's realised return.

In India, the [RBI's NBFC-P2P Directions, paragraphs 22–24, 35 and 46](https://rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12934), describe the intermediary model, lender-borne credit loss, upfront fees and the absence of an assurance of recovery. Ask for the signed loan terms, complete fee schedule and dated lender-level transaction history. Check whether reported returns include defaults, recoveries, idle cash and all applicable charges. A platform's headline rate or profitability cannot answer those questions for you.

Continue with [vintages, defaults and recoveries](p2p-vintages-defaults-recoveries.md), or return to [platform checks before lending](p2p-platform-checks-before-lending-india.md).

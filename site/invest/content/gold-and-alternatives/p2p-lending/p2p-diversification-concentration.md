---
title: "P2P lending diversification: concentration and correlated risk"
description: "See what spreading loans can and cannot do, and check exposure to borrowers, common shocks and platform operations."
slug: p2p-diversification-concentration
hub: invest
category: gold-and-alternatives
subcategory: p2p-lending
tags: [p2p-lending, diversification, concentration, credit-risk, platform-risk]
type: supporting
contentKind: guide
level: intermediate
series: {id: p2p-lending, title: P2P lending from basics to due diligence, order: 8}
tldr: "Spreading principal across borrowers can reduce the impact of one default, but similar borrowers may fail together and a shared platform can create operational concentration. Limits are not guarantees."
author: Chirag Singhal
published: 2026-12-31
updated: 2026-12-31
lastChecked: 2026-12-31
ymyl: true
sensitive: false
sources:
  - https://rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12934
  - https://www.fca.org.uk/publication/policy/ps19-14.pdf
---

> [!WARNING]
> **Not investment advice**
>
> Diversification does not eliminate loss or make a P2P loan a deposit. The figures below are hypothetical and do not estimate actual default probabilities or returns. The cited rules were checked; no current platform or portfolio was independently evaluated.

## What spreading exposure does

Peer-to-peer (P2P) lending connects lenders with borrowers through a platform. **Concentration** is a large exposure to one borrower or a common source of risk; **diversification** spreads exposures so that a single adverse event need not dominate the outcome. Count borrowers, not just loan entries: multiple loans to the same borrower may be one credit exposure. If borrower identity or linked exposures cannot be established, treat the true concentration as unknown.

Consider ₹10,000 of hypothetical principal with no interest, fees, recoveries or prior repayments. In portfolio A it is spread equally across 10 unrelated borrowers, ₹1,000 each; in portfolio B it is spread equally across 100 unrelated borrowers, ₹100 each. Assume one borrower in each portfolio defaults completely and every other borrower repays in full.

| Portfolio | Principal per borrower | Loss from one complete default | Loss as share of original principal |
| --- | ---: | ---: | ---: |
| A: 10 borrowers | ₹1,000 | ₹1,000 | 10% |
| B: 100 borrowers | ₹100 | ₹100 | 1% |

This illustrates the size of **one** loss, not the expected loss or relative probability of loss. If all borrowers in either portfolio default completely under the same assumptions, the loss is ₹10,000, or 100%, in both. More loans do not prevent a shared shock.

## Why loans can go bad together

**Correlated risk** means that outcomes tend to move together. Borrowers can be affected by the same employer, industry, region, economic downturn or underwriting practice. An apparently diverse list may rely on the same source of borrowers or on common data and collection partners. If that common factor deteriorates, defaults may rise together. Correlation need not be perfect to matter; the all-default example above is an extreme scenario, not a forecast.

Diversification by borrower also does not remove **platform risk**. Operational failure, cyber incidents, servicing disruption or disputed records can affect many loans simultaneously. Escrow arrangements separate specified flows but do not guarantee borrower repayment or uninterrupted servicing. The [FCA's PS19/14, sections 1 and 2](https://www.fca.org.uk/publication/policy/ps19-14.pdf), discusses borrower default, illiquidity and platform failure as distinct risks in the UK context.

## Map the exposures before relying on a loan count

| Exposure | Questions to ask | Why it matters |
| --- | --- | --- |
| Individual borrower | What is the maximum outstanding principal to one borrower across loans? Can repeat or linked exposures be identified? | Many small loan entries may still depend on one repayment source. |
| Borrower groups | What is the distribution by employer, industry, region, loan type and origination period? Are any categories unknown? | Common conditions can affect many borrowers at once. |
| Platform and partners | Who matches, holds records, collects and services? Do seemingly different apps use the same underlying intermediary or servicing provider? | Multiple app brands may not diversify a shared operational dependency. |
| Time and liquidity | When do loans mature, and what happens if a payment is late? Can cash be accessed when needed? | A spread of borrowers does not ensure cash is available on a chosen date. |
| Whole finances | How large is the lending exposure relative to money needed for near-term obligations and other risks? | Diversification within loans does not make the overall exposure suitable for every lender. |

Request a lender-level breakdown of outstanding principal, not merely the number of loans ever funded. Review the largest borrower exposure and the share in each meaningful group; classify missing breakdowns as unknown rather than assuming independence. Review the allocation as loans repay and new loans are funded. Separate cash awaiting deployment from loans already exposed to borrower risk, while recognising it may still face access or operational constraints.

## Indian limits are ceilings, not safety targets

For NBFC-P2P lending in India, the [RBI Directions, paragraphs 26–29](https://rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12934), set an aggregate lender exposure cap of ₹50 lakh across platforms, an additional net-worth certification condition above ₹10 lakh, a ₹50,000 cap to the same borrower across platforms, and a maximum loan maturity of 36 months. Consult the actual directions and applicable terms for their conditions. A cap does not guarantee repayment, set an appropriate allocation, or prove that borrowers are independent. The RBI also states that lenders bear credit losses and that it does not assure repayment (paragraphs 22(4) and 50).

Use [vintage and recovery data](p2p-vintages-defaults-recoveries.md) to examine the quality and maturity of a book; see [platform business continuity](p2p-platform-business-continuity.md) for servicing and failure questions.

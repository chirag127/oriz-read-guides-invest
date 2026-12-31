---
title: "P2P loan vintages, defaults and recoveries: read the denominator"
description: "Compare P2P loan cohorts at the same age, distinguish overdue balances from final losses, and recognise incomplete histories."
slug: p2p-vintages-defaults-recoveries
hub: invest
category: gold-and-alternatives
subcategory: p2p-lending
tags: [p2p-lending, vintages, defaults, recoveries, npa]
type: supporting
contentKind: guide
level: intermediate
series: {id: p2p-lending, title: P2P lending from basics to due diligence, order: 7}
tldr: "A low snapshot default or NPA ratio can hide a young loan book. Compare cohorts at the same age and with the same denominator, then separate overdue amounts, final losses and subsequent recoveries."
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
> These hypothetical examples are not observed platform performance. Loan losses can exceed a published average, and unfinished loans may still become overdue. The checks here cover the cited regulatory documents, not the accuracy of any individual platform's data.

## A snapshot is not a lifetime outcome

P2P lending connects individual lenders with borrowers through a platform. A **vintage** is a cohort of loans originated in the same period, such as one calendar quarter. Tracking that cohort by months since origination helps distinguish seasoning—the passage of time during which loans have a chance to become overdue—from changes in the size of the book.

In India's [NBFC-P2P Directions, paragraph 7](https://rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12934), an NPA is a loan on which interest or principal is overdue for **more than 90 days**. That definition is not automatically interchangeable with every platform's definition of default or with a final unrecoverable loss. Paragraph 40 calls for monthly disclosures including NPA ageing and lender losses; read the actual definitions and reporting period alongside the figures.

## How growth can dilute a ratio

Suppose a hypothetical platform has 100 older loans, each with ₹1,000 principal outstanding, of which 10 loans have principal or interest more than 90 days overdue. The NPA principal balance is ₹10,000 out of ₹100,000 outstanding: **10%**. Now add 900 new loans, each with ₹1,000 outstanding and none overdue by more than 90 days; all are only 60 days old. Assume no other balance changes. The NPA balance is still ₹10,000, but total outstanding is ₹1,000,000, so the snapshot ratio becomes **1%**. No older loan has improved. This is an illustration, not evidence of a particular platform's results.

The denominator can matter as much as the numerator:

| Measure | Numerator | Denominator | What it answers |
| --- | --- | --- | --- |
| Count-based overdue rate | Number of loans meeting a stated overdue definition | Eligible loan count at the stated date or in the specified cohort | How many loans, not how much money, are affected |
| Outstanding-balance NPA ratio | Outstanding principal on loans meeting the NPA definition | Outstanding principal in the defined book on the same date | Share of remaining principal currently classified as NPA |
| Cohort loss rate | Defined principal loss after specified recoveries and costs | Original principal disbursed to that cohort | How much of the original amount has been lost under the stated method |

These measures are not interchangeable. Ask whether the denominator includes repaid loans, how restructurings and write-offs are treated, whether interest is included, and whether a ratio is point-in-time or cumulative. A low balance-based ratio does not necessarily imply a low count-based rate, or vice versa.

## Compare the same age and account for censoring

Request a cohort table showing origination period, number and original principal, loan terms, and status at 3, 6, 12 months and later as applicable. Compare cohorts at the **same elapsed age**, with the same overdue definition and denominator. Also compare like loan types and risk categories; a change in borrower mix or underwriting can distort a comparison.

**Censoring** means the observation window ends before all outcomes are known. A 60-day-old loan cannot yet have a payment more than 90 days overdue, so zero NPAs in that cohort is not evidence of a clean full-term record. Even a 12-month observation may be incomplete for longer loans or late recoveries. Show how many loans have reached each age, how many have repaid or remain outstanding, and whether missing records or early exits affect the population. Do not compare a young cohort's observed lifetime losses with a fully matured cohort's losses as if both had equal follow-up.

## Default, write-off and recovery

A default is a failure under a defined contractual or reporting rule; an NPA is a regulatory classification using the specified overdue threshold. A write-off is an accounting or reporting action, not proof that collection has stopped. **Recovery** is money subsequently collected; the date, amount, costs and whether it is principal or interest all matter.

For example, assume 10 hypothetical loans have ₹1,000 principal each outstanding at default, a ₹10,000 total, with no additional missed interest or collection costs. If ₹3,000 of that principal is later recovered and the remaining ₹7,000 is ultimately unrecoverable, the final principal loss on those loans is ₹7,000, or 70% of the defaulted principal. If these loans came from a cohort originally funded with ₹100,000, that principal loss is 7% of the cohort's original principal. Until collection ends, ₹7,000 is merely the unrecovered balance, not necessarily the final loss. The recovery may arrive much later and reduce the annualised return even when some principal is eventually returned.

The calculation above explains how recoveries affect principal loss under the stated assumptions. The [FCA's PS19/14, paragraph 2.36](https://www.fca.org.uk/publication/policy/ps19-14.pdf), addresses disclosure of expected and actual defaults and returns. Its UK context should not be treated as Indian law. Ask a platform for gross defaults, recoveries and collection costs separately, by cohort and reporting date, rather than accepting a single unexplained "net default" figure. If it cannot supply comparable mature-cohort histories, record that as a data gap—not as zero risk.

For cash-flow arithmetic see [net returns and losses](p2p-net-returns-losses.md); next, consider [diversification and concentration](p2p-diversification-concentration.md).

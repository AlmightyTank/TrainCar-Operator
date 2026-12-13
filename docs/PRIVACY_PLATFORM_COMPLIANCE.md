# v0.0H — Privacy and platform compliance
## PC-01 (R/P) — Privacy first
Local-only saves/settings, no telemetry, mandatory account or ad SDK in core. Before commercial feature document data flows, purposes, retention/deletion, processors, consent, audience classification and disclosures; minimal data, opt-out, no personalized ads for minors, fail closed on unknown consent/age. Gameplay not conditional on consent. COPPA imposes requirements on child-directed online services and operators with actual knowledge of collecting under-13 personal information. Specialist review of applicable privacy, consumer and children's laws, parental consent where required. No legal or platform approval claimed.
## PC-02 (P/O) — Channel review
Official documentation checked 2026-12-13; recheck at release by country, store and audience.
| Channel | Candidate | Release gate |
|---|---|---|
| Android Play | Play billing for in-app digital premium unless policy exception applies; optional rewarded ads | Payments, Families, target audience/content rating, Data safety, compliant SDK/consent, restore/refund/revoke entitlement |
| Windows | Microsoft Store or direct distribution undecided | Game-specific store transaction rules (do not assume non-game exceptions), age rating, privacy, direct-channel consumer obligations |
| Web | Static free core; optional rewarded web ads if approved; premium method open | Provider eligibility, consent/cookies/storage, HTTPS, eviction disclosure, entitlement restoration unresolved |

Official sources:
- Google Play Payments: https://support.google.com/googleplay/android-developer/answer/9858738
- Google Play Families: https://support.google.com/googleplay/android-developer/answer/9893335
- AdMob rewarded policy: https://support.google.com/admob/answer/7313578
- Microsoft Store Policies v7.20: https://learn.microsoft.com/windows/apps/publish/store-policies
- Google Ad Manager rewarded web: https://support.google.com/admanager/answer/9116812
- FTC COPPA: https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa

AdMob rewards must be nontransferable and disclosed, genuine opt-in, no pressure. Web rewarded support exists but not approval for this product. Cached verified entitlement may permit offline cosmetics; restore/revoke online under selected store terms, core never disabled. No commercial channel or provider approved, no payment/SDK integration.

# ShusthoSetu (সুস্থসেতু)
## One Identity. Connected Care.

**Event:** E-Health Hackathon & Symposium (Ministry of Health and Family Welfare, Government of the People's Republic of Bangladesh)  
**Submission deadline:** 31 December 2026  
**Team Name:** NSU_MediEasy  
**Team Members:** Ahnaf Sadeed, Farhana, Sanzida Afrin  
**Institution:** North South University, Dhaka, Bangladesh  
**GitHub:** https://github.com/Ahnaf-Sadeed  
**Primary thematic area:** 002 — Electronic Medical Record for Outpatients  
**Related thematic areas:** 007 — Pharmacy; potential interoperability with 008 — Laboratory and 004 — Referral System  
**Last updated:** 30 December 2026

---

## 1. Project Overview

ShusthoSetu is a privacy-first digital health identity and outpatient record concept designed for Bangladesh. It aims to make a patient's relevant medical history portable across participating hospitals while helping clinicians review existing medicines, reducing avoidable duplication and improving how patients understand their care instructions.

The concept brings together four connected interfaces: a clinician-facing outpatient record, a legacy prescription digitisation bridge, a privacy-controlled hospital kiosk and a patient portal. A single health identity links the experience, while access to sensitive information is gated by authentication and recorded for later review.

ShusthoSetu aligns directly with Bangladesh's national digital-health direction. Following the Ministry of Health and Family Welfare's (MOHFW) Shared Health Record (SHR) architecture and June 2026 parliamentary announcements targeting universal e-health cards by 2028 to help prevent medication duplication and improve clinical decision-making, ShusthoSetu focuses on the outpatient, pharmacy-review and patient-comprehension layer required at the point of care.

The current submission prototype demonstrates the main user journeys with sample data. It is a front-end simulation and is not connected to live BM&DC, DGHS, DGDA or hospital systems.

---

## 2. Problem Statement

Outpatient care in Bangladesh frequently spans multiple facilities, paper prescriptions and disconnected records. Health experts have estimated that private providers deliver roughly two-thirds of healthcare services in the country, meaning a record confined solely to public hospitals misses a major share of a patient's real-world history. Meanwhile, while government hospital automation is expanding—with 87 government hospitals reported as operational in Parliament on 25 June 2026 (61 Upazila Health Complexes, 14 district hospitals, 2 medical college hospitals and 10 national-level hospitals)—digitising the wider public health network spans roughly 15,000 health facilities.

When a patient moves between providers with paper records, clinicians often lack a consolidated view of medicines prescribed elsewhere. Brand-based prescribing compounds the risk that two different products share the same active ingredient. Published Bangladesh studies illustrate the persistent scale of these prescription-quality challenges:

- **High polypharmacy and antibiotic use in Dhaka hospitals (2025):** A cross-sectional study of selected Dhaka hospitals reported an average of **5.14 medicines per prescription** (median 5, mode 4), with **20.25% (n = 81)** containing eight or more medicines and antibiotics appearing in **51% of encounters** (Rahman et al., 2025).
- **Widespread absence of generic names (2024):** A study of **400 prescriptions** collected across randomly selected hospitals in southeastern Bangladesh (February–September 2021) found that **95% lacked generic names**, **50.3% lacked patient names**, and **40.50%** included essential medicines (Samadd et al., 2024).
- **Prescription writing and decision errors baseline (2015):** An earlier single-site tertiary hospital audit of **200 prescriptions (978 drugs)** recorded **0% generic-name prescribing**, **78%** of prescriptions containing antibiotics, **76.5%** containing four or more drugs, and **769 prescription errors** (3.85 per prescription)—including **279** missing dose strengths (36.28%), **35** illegible handwritten drug names (4.55%), **31** improper abbreviations (4.03%), **409** drug interactions (53.19%) and **15** therapeutic duplications (1.95%) (Sultana et al., 2015).

*Note: These figures come from facility- or region-specific studies and represent empirical context rather than a single nationwide error rate.*

Public-facing hospital displays introduce an additional privacy risk if personal health information is visible before authentication. ShusthoSetu addresses these linked problems through a portable patient-identity record concept, active-ingredient matching, human-verified prescription digitisation and a kiosk flow that hides health details until PIN verification.

---

## 3. Proposed Solution

### Module A — Clinician Outpatient Record

A clinician signs in through a demo BM&DC identity gate and searches for a patient using a Health ID or name. The prototype presents a consolidated medication list, selected lab information, visit history and access events. A prescription composer checks a curated brand-to-generic mapping before adding a medicine.

An exact active-ingredient match triggers a high-priority duplicate warning. A same-class overlap triggers a caution for clinician review. These checks are decision-support prompts, not autonomous prescribing decisions.

### Module B — Legacy Prescription Bridge

The OCR interface accepts a local prescription image or a demonstration sample and walks through four stages: image intake, text recognition, brand-to-generic matching and professional verification. The current OCR output is simulated. In a production system, uncertain handwriting, missing dose strengths and low-confidence medicine names would require mandatory verification by an authorised clinician or pharmacist before entering the patient's record.

### Module C — Privacy-Controlled Hospital Kiosk

The kiosk is designed for a vertical 9:16 public display with three distinct states:

1. **Idle:** A neutral welcome and scan prompt. No health information is displayed.
2. **Identity gate:** After a QR scan, the kiosk displays only a greeting, a masked or unmasked first name according to the patient's preference, and a PIN entry interface.
3. **Authenticated view:** After successful PIN verification, the patient views a concise care summary and can request an audio readout. The demonstration enforces a **45-second inactivity countdown** and a manual **"Log out & clear screen"** action.

The QR code in this prototype is an illustrative token containing no medicine list, diagnosis or lab result. Production deployment must use cryptographically secure opaque tokens with server-enforced authentication and session expiry.

### Module D — Patient Portal

The patient portal presents active medicines, selected lab information, a digital health identity card, a name-masking preference and recent access events. It is designed to help patients review their instructions and next steps without replacing medical or pharmacy advice.

---

## 4. What Is Innovative About the Approach?

- **Portability across public and private care:** Anchored to a patient identity rather than a single facility's siloed database, preparing for integration with DGHS's Shared Health Record model.
- **Active-ingredient medication review:** Compares generic ingredients and therapeutic classes—not brand names alone—directly addressing low generic-name prescribing rates documented in Bangladesh.
- **Paper-to-digital transition bridge:** Recognises that legacy paper prescriptions will remain common during the national rollout and routes digitised entries through human review.
- **Privacy-first public access:** Separates QR identification from health-data disclosure, keeping sensitive information hidden behind PIN authentication and automatic screen clearing.
- **Patient comprehension and accessibility:** Plain-language medicine purposes, follow-up prompts and optional speech playback help patients understand prescriptions after leaving busy OPDs.
- **Auditability by design:** Logs which professional identity accessed a profile, from which facility and when, making access visible to the patient.

---

## 5. Intended Users and Stakeholders

- Outpatient clinicians and authorised healthcare professionals
- Patients and caregivers (including those using shared hospital kiosks)
- Hospital pharmacies and pharmacists
- Laboratory and diagnostic services
- Public and private healthcare facilities
- Health-system administrators and national agencies (MOHFW, DGHS, BM&DC, DGDA)

---

## 6. Prototype Status

The local React prototype currently demonstrates:

- Clinician login using a sample BM&DC allowlist
- Patient selection and sample longitudinal outpatient record
- Medication entry with demo exact-duplicate and same-class overlap alerts
- Simulated OCR workflow and curated brand-to-generic medicine mapping
- Portrait 9:16 kiosk with simulated QR scan, PIN gate and 45-second inactivity reset
- Patient portal with sample medication and lab information
- QR identity card, name-masking preference, audit events and browser speech playback
- Local demo persistence using browser `localStorage`

**Not yet implemented (planned for pilot phases):** live BM&DC verification against `verify.bmdc.org.bd`, DGHS Shared Health Record or hospital system integration, DGDA medicine catalogue synchronisation, production OCR engine, validated clinical AI/NLP service, server-side authentication, encrypted backend database, tamper-resistant audit storage and clinically validated decision-support rules.

---

## 7. Privacy, Safety and Bangladesh Regulatory Alignment

The prototype uses fictional demonstration data and **must not** be used with real patient records. Client-side controls illustrate the target workflow only and do not provide production security.

A production pilot must comply with Bangladesh's **Personal Data Protection Act, 2026** (*ব্যক্তিগত উপাত্ত সুরক্ষা আইন, ২০২৬*, Act No. 63 of 2026), published in the official Gazette on 10 April 2026 (repealing the Personal Data Protection Ordinance, 2025 and its 2026 amendment under Section 44). Under the Act, most provisions are treated as effective from 6 November 2025, while Section 23 (Chief Data Officer) and Sections 31–35 (complaints, fines and compensation) take effect on a future date set by Government gazette notification. Because secondary implementing regulations—covering breach timelines, retention schedules, security standards and cross-border transfer rules—remain under development as of late 2026, formal legal review against the prevailing official **Bangla** text (Section 45) is required before handling real patient data.

| Production requirement | ShusthoSetu design control | Relevant Bangladesh framework |
| --- | --- | --- |
| **Sensitive health data protection & privacy by design** | Minimal data exposure on kiosk; name masking; opaque QR references carrying zero medical payload | PDPA 2026 defines health data (*স্বাস্থ্যসম্পর্কিত উপাত্ত*) as sensitive personal data; **s. 22** (privacy by design) |
| **Lawful basis, consent & transparency** | Clear patient consent flows, plain-language notices and visible access history; separate policy for emergencies | PDPA 2026 **s. 5** (verifiable consent), **s. 7** (health-worker treatment & emergency grounds), **s. 10(4)** (non-waivable rights), **s. 15–16** (notice & purpose limitation), **s. 24** (emergency/public-health exemption) |
| **Automated decision-support safeguards** | Duplicate and class-overlap prompts require clinician review; OCR outputs require human sign-off; clear user notice | PDPA 2026 **s. 13** (duty to inform before automated processing & right to withdraw consent) |
| **Technical security & vendor governance** | Server-side RBAC, secure password hashing, short-lived kiosk sessions, encryption in transit and at rest, pseudonymisation, regular testing | PDPA 2026 **s. 8** (fiduciary liability for processors/vendors), **s. 17** (pseudonymisation, encryption, recovery, testing) |
| **Auditability, retention & breach readiness** | Tamper-resistant, patient-visible access logs and documented incident-response procedure | PDPA 2026 **s. 18** (retention limits), **s. 19** (minimum 5-year processing register), **s. 20** (breach notification to the National Data Management Authority) |
| **Professional & medicine governance** | Integration roadmap for verified clinician credentials and official national drug registries | **BM&DC** register (`verify.bmdc.org.bd`) and medical confidentiality rules; **DGDA** (`dgda.gov.bd`) under the **Drug and Cosmetics Act, 2023** |

*Note: Once Sections 31–35 commence, PDPA 2026 authorises administrative fines of up to BDT 25 lakh (up to BDT 50 lakh for significant data fiduciaries under s. 32), with higher penalties for repeat breaches. ShusthoSetu assists clinical judgement and does not independently diagnose, prescribe, discontinue medicines or modify doses.*

---

## 8. Implementation Roadmap

**Phase 1 — Prototype and workflow validation (Months 1–3)**  
Validate the four user journeys with outpatient clinicians, pharmacists and patient representatives. Refine the curated medicine catalogue, kiosk ergonomics, Bangla wording and privacy flows. Define scope and governance for a controlled pilot at a participating OPD and pharmacy.

**Phase 2 — Controlled pilot and interoperability preparation (Months 4–9)**  
Build a hardened backend implementing server-side authentication, RBAC, encrypted storage and tamper-resistant audit logs. Test low-bandwidth resilience, evaluate technical integration options for BM&DC verification and DGDA drug-catalogue mapping, and conduct independent security, usability and PDPA 2026 compliance reviews prior to processing any real patient data.

**Phase 3 — Scaled interoperability (Months 10–18)**  
Subject to regulatory approvals, pilot evaluation outcomes and institutional agreements, expand participation across both public and private facilities and align data exchange with MOHFW/DGHS Shared Health Record (SHR) standards and the ongoing national e-health card pilot (planned for >90% resident coverage across six pilot districts by May 2027, toward the 2028 nationwide target). Expand Bangla language support, human-in-the-loop OCR accuracy and operational analytics.

---

## 9. Proposed Evaluation Metrics and Pilot KPIs

Because the current build is a front-end simulation, the following metrics represent **proposed targets for a controlled Phase 2 pilot**, not measured results from the prototype:

| Category | Proposed KPI | Target / measurement method (controlled pilot) |
| --- | --- | --- |
| **Medication safety** | Duplicate active-ingredient catch rate | Percentage of seeded/real same-ingredient conflicts flagged accurately during prescription composition before sign-off, validated against pharmacist audit |
| **Prescription digitisation** | OCR verification time & correction rate | Median pharmacist/clinician review time per scanned paper prescription and percentage of fields requiring manual edit prior to approval |
| **Kiosk privacy & usability** | Unauthenticated exposure & session reset reliability | 0 health-data disclosures prior to PIN verification in security testing; 100% session clearing at 45 seconds of inactivity or manual logout |
| **Patient comprehension** | Post-visit recall of timing & purpose | Exit-survey comparison of patients using kiosk summary / audio readout versus standard paper instructions alone |
| **Operational fit** | Clinician task completion & low-bandwidth load | Median seconds to look up a patient's active medications and page-load performance under typical hospital network conditions |
| **Audit & compliance** | Access-log completeness | 100% of record reads/writes logged with actor ID, facility ID, timestamp and purpose, retained for at least five years per PDPA 2026 s. 19 |

---

## 10. Risks and Mitigations

| Risk | Mitigation |
| --- | --- |
| **Incorrect OCR reading** | Confidence thresholds, mandatory human verification and correction tracking |
| **False duplicate alert** | Generic ingredient mapping governance and clinician override with documented reason |
| **Poor connectivity** | Resilient low-bandwidth operation and safe local queuing with secure sync rules |
| **Unauthorised access** | Server-side authentication, least-privilege roles, short session expiry and audit review |
| **Low adoption** | Co-design with clinicians, pharmacists, patients and facility administrators |
| **Interoperability complexity** | Align data models and exchange methods with national SHR standards through technical review |

---

## 11. Team — NSU_MediEasy

- **Ahnaf Sadeed**
- **Farhana**
- **Sanzida Afrin**

*North South University, Dhaka, Bangladesh*

---

## 12. Conclusion

ShusthoSetu proposes a practical way to connect outpatient records, medication review and patient-facing care instructions around a portable health identity. Its central design principle is that health information should follow the patient while remaining protected from unauthorised access. The current prototype makes the core workflows tangible for evaluation; the next stage is clinical validation, secure backend engineering and carefully governed pilot testing.

---

## 13. References

1. **E-Health Hackathon & Symposium (Bangladesh)** — Ministry of Health and Family Welfare, People's Republic of Bangladesh (Strategic Partner: WHO; Digital Transformation Partner: ADN Telecom; Gold Sponsor: Incepta Pharmaceuticals). Submission deadline: 31 December 2026. https://ehealthhackathonbd.org/ | https://ehealthhackathonbd.org/register/participant | https://ehealthhackathonbd.org/bootcamp
2. **Bangladesh Sangbad Sangstha (BSS), 10 June 2026** — *"Every citizen to get e-health cards by 2028: Health Minister"* (parliamentary statement by Health Minister Sardar Md. Sakhawat Husain citing digital health IDs, preventing drug duplication, and AI-based national e-prescriptions). https://www.bssnews.net/js-session/394399 (also covered by The Business Standard / UNB: https://www.tbsnews.net/bangladesh/health/every-citizen-get-e-health-cards-2028-health-minister-1459186)
3. **Bangladesh Sangbad Sangstha (BSS), 25 June 2026** — *"Comprehensive automation system currently operational in 87 govt hospitals: Minister"* (including the draft TAPP for a five-district health ID / e-health card pilot). https://www.bssnews.net/js-session/399613
4. **Jonda Health, 5 October 2026** — *"Bangladesh's Health ID and Shared Health Record: Getting Hospital Data Ready to Connect"* (summarising the 87 automated hospital breakdown, January 2024 Health ID pilot, ~15,000 facilities scope citing *The Daily Star*, and ~two-thirds private-sector care share citing *The Business Standard*). https://www.jonda.health/articles/bangladesh-health-id-shared-health-record
5. **New Age (Jahidul Islam), 3 November 2026** — *"Govt eyes 90pc e-health card coverage in 6 dists by May"* (Health Services Division first-phase pilot targeting >90% e-health card coverage across six districts by May 2027).
6. **Personal Data Protection Act, 2026 (*ব্যক্তিগত উপাত্ত সুরক্ষা আইন, ২০২৬*), Act No. 63 of 2026** — Laws of Bangladesh, official Bangla text: https://bdlaws.minlaw.gov.bd/act-details-1692.html | Official Gazette PDF (10 April 2026): https://www.dpp.gov.bd/upload_file/gazettes/61156_38449.pdf
7. **Legal summaries of PDPA 2026 (unofficial English analyses):**
   - TRW (21 October 2026), *"Health Data Protection in Bangladesh: 2026 Mistakes to Avoid"*: https://trw.co/health-data-protection-in-bangladesh/
   - FrithX (23 December 2026), *"Personal Data Protection Act 2026 (Bangladesh) in English: Summary by Section"*: https://www.frithx.com/blog/personal-data-protection-act-2026-english/
   - The Justice Corner (13 December 2026), *"Personal Data Protection Act 2026 in Bangladesh"*: https://justicecornerbd.com/blogs/personal-data-protection-act-2026-in
8. **Rahman, M. T., Talha, M. A., Karim, S., Haque, M. F., & Labu, Z. K. (2025)** — *"Investigation of Prescribing Patterns and Rationality in Selected Hospitals of Dhaka city, Bangladesh: a Cross-Sectional Study"*, *Dhaka University Journal of Pharmaceutical Sciences*, 24(2): 187–196. DOI: https://doi.org/10.3329/dujps.v24i2.86369 | https://banglajol.info/index.php/JPharma/article/view/86369
9. **Samadd, M. A., Munia, A. T., Ferdousi, M. J., Sikdar, K. M. Y. K., Islam, M. A., Al Hossain, A. S. M. M., & Sarkar, M. R. (2024)** — *"Analgesic and Proton Pump Inhibitor Combinations in Prescriptions: An Insights from the Southeastern Region of Bangladesh"*, *Malaysian Journal of Medicine and Health Sciences*, 20(4): 107–113. DOI: `10.47836/mjmhs20.4.14` | https://www.researchgate.net/publication/382918127_Analgesic_and_Proton_Pump_Inhibitor_Combinations_in_Prescriptions_An_Insights_from_the_Southeastern_Region_of_Bangladesh
10. **Sultana, F. et al. (2015)** — *"Prescribing Pattern and Prescription Errors: A Study at a Tertiary Care Hospital of Bangladesh"*, *Bangladesh Pharmaceutical Journal*, 18(1): 20–24. https://www.banglajol.info/index.php/BPJ/article/view/23509/16115
11. **Regulatory portals:** Bangladesh Medical & Dental Council (BM&DC) verification service (`verify.bmdc.org.bd`); Directorate General of Drug Administration (DGDA) (`dgda.gov.bd`, Drug and Cosmetics Act, 2023).

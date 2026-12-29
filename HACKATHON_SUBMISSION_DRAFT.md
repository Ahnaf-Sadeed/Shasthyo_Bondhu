# ShusthoSetu (সুস্থসেতু)
## One Identity. Connected Care.

**Applicant:** Ahnaf Sadeed  
**Institution:** North South University  
**Primary sector:** 002 — Electronic Medical Record for Outpatients  
**Related sectors:** 007 — Pharmacy; potential interoperability with 008 — Laboratory and 004 — Referral System

---

## 1. Project overview

ShusthoSetu is a privacy-first digital health identity and outpatient record concept designed for Bangladesh. It aims to make a patient's relevant medical history portable across participating hospitals while helping clinicians review existing medicines, reducing avoidable duplication and improving how patients understand their care instructions.

The concept brings together four connected interfaces: a clinician-facing outpatient record, a legacy prescription digitisation bridge, a privacy-controlled hospital kiosk and a patient portal. A single health identity links the experience, while access to sensitive information is gated by authentication and recorded for later review.

The current submission prototype demonstrates the main user journeys with sample data. It is a front-end simulation and is not connected to live BM&DC, DGHS, DGDA or hospital systems.

## 2. Problem statement

Outpatient care can involve multiple facilities, paper prescriptions and disconnected records. When a patient visits a different doctor, the clinician may not have a consolidated view of the medicines already prescribed elsewhere. Brand-based prescriptions can also make it harder for patients and providers to recognise when two products contain the same active ingredient.

Handwritten or poorly structured prescriptions can be difficult to interpret and digitise. Patients may leave a busy hospital without a clear understanding of medicine purpose, timing or follow-up instructions. Public-facing digital displays create an additional risk if personal health information is visible before the patient is authenticated.

ShusthoSetu addresses these connected problems through a portable record concept, medicine ingredient matching, assisted prescription digitisation and a kiosk flow that keeps health details hidden until PIN verification.

## 3. Proposed solution

### Module A — Clinician outpatient record

A clinician signs in through a demo BM&DC identity gate and searches for a patient using a Health ID or name. The prototype presents a consolidated medication list, selected lab information, visit history and access events. A prescription composer checks a small curated brand-to-generic mapping before adding a medicine.

An exact active-ingredient match is presented as a high-priority duplicate warning. A same-class overlap is presented as a caution for clinician review. These checks are decision-support prompts, not autonomous prescribing decisions.

### Module B — Legacy prescription bridge

The OCR interface accepts a local prescription image or a demonstration sample. It illustrates a staged process: image intake, text recognition, brand-to-generic matching and professional verification. The current OCR output is simulated. In a production system, uncertain handwriting and low-confidence medicine names would require review by an authorised clinician or pharmacist.

### Module C — Privacy-controlled hospital kiosk

The kiosk is designed for a vertical 9:16 public display. Its interaction has three states:

1. **Idle:** a neutral welcome and scan prompt. No health information is shown.
2. **Identity gate:** after a QR scan, the kiosk displays only a greeting, a masked or unmasked first name according to the patient's setting, and a PIN entry interface.
3. **Authenticated view:** after successful PIN verification, the patient can view a concise care summary and request an audio readout. The demonstration includes a 45-second inactivity countdown and a manual “Log out & clear screen” action.

The QR in this prototype is an illustrative token and contains no medicine list, diagnosis or test result. Production must use cryptographically secure opaque tokens and server-enforced authentication and session expiry.

### Module D — Patient portal

The patient portal presents active medicines, selected lab information, a digital health identity card, name-masking preference and recent access events. It is intended to help patients review their information and understand the next step in their care without replacing professional advice.

## 4. What is innovative about the approach?

- **Portability across facilities:** the concept is designed around a patient identity rather than a single hospital's local record.
- **Ingredient-aware medication review:** the prototype compares active ingredients, not only brand names, to flag exact duplicates.
- **Paper-to-digital bridge:** the OCR module addresses the reality that legacy prescriptions may remain paper-based.
- **Privacy-first public access:** the kiosk separates QR recognition from disclosure of health information.
- **Patient comprehension:** plain-language medicine purposes, follow-up prompts and optional audio readout support more accessible communication.
- **Auditability by design:** the concept records who accessed a profile, under which professional identity and at which facility.

## 5. Intended users and stakeholders

- Outpatient clinicians and authorised healthcare professionals
- Patients and caregivers
- Hospital pharmacies and pharmacists
- Laboratory services
- Public and private healthcare facilities
- Health-system administrators and relevant government stakeholders

## 6. Prototype status

The local React prototype demonstrates:

- Doctor login using a sample BM&DC allowlist
- Patient selection and sample longitudinal record
- Medication entry and demo duplicate / same-class checks
- Simulated OCR workflow and curated medicine mapping
- Portrait kiosk with simulated QR scan, PIN gate and 45-second inactivity reset
- Patient portal with sample medication and lab information
- QR identity card, name masking preference, audit events and browser speech playback
- Local demo persistence using browser localStorage

**Not implemented:** live BM&DC verification, DGHS or hospital integration, DGDA catalogue synchronisation, production OCR, a real clinical AI service, server-side authentication, encrypted patient database or validated clinical decision support.

## 7. Privacy, safety and responsible implementation

The prototype uses fictional demonstration records and must not be used with real patient data. Its client-side controls are illustrative and do not provide production security.

A production implementation should include:

- Server-side authentication and role-based access control
- Secure password hashing and short-lived, server-validated kiosk sessions
- Opaque, cryptographically random QR references that do not expose personal or medical data
- Encryption in transit and at rest, secure backups and controlled key management
- Tamper-resistant access logs and patient-visible access history
- Explicit consent and clear rules for emergency or exceptional access
- Human review of OCR output and medicine mappings
- Clinical governance for duplicate and therapeutic-class alerts
- Security, privacy and legal review against applicable Bangladesh requirements before any pilot

The system should assist professional judgement, not independently diagnose, prescribe, stop medicines or change doses. Patients should be directed to their doctor or pharmacist when medication conflicts or unclear instructions arise.

## 8. Implementation roadmap

**Phase 1 — Prototype and workflow validation (Months 1–3)**  
Validate the four user journeys with clinicians, pharmacists and patient representatives. Refine the medicine catalogue, kiosk usability and privacy workflow. Define a small, controlled pilot with a participating OPD and pharmacy.

**Phase 2 — Controlled pilot and interoperability preparation (Months 4–9)**  
Build a secure backend, establish governance and access controls, test low-bandwidth workflows, and assess technical options for verified professional identity and medicine catalogue integration. Conduct usability and security testing before handling real patient information.

**Phase 3 — Scaled interoperability (Months 10–18)**  
Subject to approvals, pilot outcomes and technical agreements, expand facility participation and develop standards-based exchange with relevant national health information infrastructure. Improve Bangla language support, OCR quality and operational analytics.

## 9. Proposed pilot indicators

These are **proposed targets for evaluation**, not achieved results:

| Indicator | Proposed measure |
|---|---|
| Duplicate medicine alerts | Share of known exact generic duplicates correctly flagged in a validated test set |
| Prescription completeness | Share of prescriptions containing required structured fields |
| Patient comprehension | Share of pilot participants who can correctly explain key medicine and follow-up instructions |
| OCR processing | Median time to digitise a paper prescription, with confidence and correction rates reported |
| Public kiosk privacy | Number of unauthenticated sessions that expose protected health information; target: zero |
| Repeat testing | Change in avoidable repeat tests where prior verified results are available and clinically appropriate |

Targets should be finalised with pilot sites after baseline measurement and clinical validation.

## 10. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Incorrect OCR reading | Confidence thresholds, human verification and correction tracking |
| False duplicate alert | Generic ingredient mapping governance and clinician override with documented reason |
| Poor connectivity | Design for resilient low-bandwidth operation and safe local queuing; define secure sync rules |
| Unauthorised access | Server-side authentication, least-privilege roles, session expiry and audit review |
| Low adoption | Co-design with clinicians, pharmacists, patients and facility administrators |
| Interoperability complexity | Align data models and exchange methods with applicable national standards through technical review |

## 11. Conclusion

ShusthoSetu proposes a practical way to connect outpatient records, medication review and patient-facing care instructions around a portable health identity. Its central design principle is that health information should follow the patient while remaining protected from unauthorised access. The current prototype makes the core workflows tangible for evaluation; the next stage is clinical validation, secure backend engineering and carefully governed pilot testing.

---

## References and evidence to add before final submission

This draft intentionally does not repeat unverified numerical claims from the earlier concept notes. Before submission, add primary, traceable sources for any claims about prescription error rates, hospital digitisation coverage, national health ID timelines, legal provisions or government system status. Verify the exact title, date, Act number and section wording of any Bangladesh law against the official Gazette or authoritative government publication. Do not present prototype targets as measured outcomes or imply that a government agency has approved or integrated the prototype.

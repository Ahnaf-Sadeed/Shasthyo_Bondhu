# স্বাস্থ্য বন্ধু (Shasthyo Bondhu)

### Connected Care for Everyone.

A patient-centred digital healthcare platform designed to make outpatient healthcare more connected, understandable, and accessible in Bangladesh.

![Shasthyo Bondhu Logo](public/assets/logo.webp)

---

## Project Information

| Field | Details |
|---|---|
| Project Name | স্বাস্থ্য বন্ধু (Shasthyo Bondhu) |
| Tagline | Connected Care for Everyone |
| Project Category | Digital Healthcare Platform |
| Team Leader | Ahnaf Sadeed |
| Team Members | Farhana, Sanzida Afrin |
| Institution | North South University, Dhaka, Bangladesh |
| Live Demo | https://shasthyo-bondhu.vercel.app/ |
| GitHub Repository | https://github.com/Ahnaf-Sadeed/ShasthyoBondhu |

---

# 1. Project Overview

Shasthyo Bondhu is a digital healthcare platform concept developed to improve continuity of outpatient care in Bangladesh.

Patients frequently visit multiple hospitals, clinics, and doctors while carrying separate prescriptions and laboratory reports. As a result, important medical information may remain scattered across different healthcare facilities, making it difficult for healthcare professionals to review a patient's complete medical history.

Shasthyo Bondhu aims to address this challenge through a connected digital health experience that brings together:

- A clinician-facing outpatient medical record.
- A prescription digitisation and review interface.
- A privacy-focused hospital kiosk.
- A patient portal for understanding and tracking healthcare instructions.

The platform is designed around a unified patient health identity. It aims to help authorised healthcare professionals review available medical information while allowing patients to understand their prescribed medicines, laboratory instructions, and follow-up schedules.

The current application is an interactive frontend prototype that demonstrates the proposed workflows using fictional patient records and simulated services. It is not connected to live government databases, hospital systems, or official healthcare APIs.

The long-term vision is to develop Shasthyo Bondhu into a secure and interoperable healthcare platform through authorised integration with relevant national digital health infrastructure.

# 2. Problem Statement

Outpatient healthcare in Bangladesh involves multiple healthcare providers, separate medical records, paper prescriptions, and disconnected laboratory services.

These challenges can affect the continuity of care and make it difficult for patients and healthcare professionals to access relevant medical information.

### Fragmented Medical Records

Patients frequently visit different hospitals, clinics, and private chambers. Their previous prescriptions, laboratory reports, and medication histories may remain separated across different facilities.

### Potential Duplicate Medication

Different pharmaceutical brands can contain the same active ingredient. Without access to previous medication records, healthcare professionals may find it difficult to identify potential duplicate prescriptions.

### Difficulty Understanding Prescriptions

Patients may struggle to understand:

- What each prescribed medicine is intended to treat.
- When a medicine should be taken.
- Whether it should be taken before or after meals.
- How long the prescribed treatment should continue.
- What to do when prescription instructions are unclear.

### Unclear Laboratory Instructions

Patients may receive laboratory test recommendations without fully understanding what the tests are generally used to investigate or how they relate to their follow-up care.

### Follow-up and Treatment Tracking

Patients can forget medicine schedules, treatment durations, and upcoming appointments, particularly when instructions are provided only on paper.

### Public Healthcare Privacy

Displaying medical information on public hospital screens or exposing sensitive information through QR codes can create privacy risks.

Shasthyo Bondhu addresses these problems through a connected patient record concept, medication review, prescription explanations, authenticated kiosk access, and patient-facing follow-up tools.

# 3. Proposed Solution: Four Connected Modules

## A. Doctor Portal

The Doctor Portal provides a demonstration interface for healthcare professionals to review patient information and manage outpatient records.

**Features:**

- Demonstration doctor login.
- Sample BM&DC identity verification interface.
- Patient search using Health ID or patient name.
- Access to sample patient medical records.
- Medication history and available laboratory information.
- Previous visit information.
- Brand-to-generic medicine matching.
- Potential duplicate active-ingredient warnings.
- Same-therapeutic-class medication overlap cautions.
- Prescription composition workflow.
- Patient follow-up and next appointment information.
- Access event history.

The medication matching feature is designed as clinical decision support. Potential conflicts are highlighted for professional review rather than automatically changing or approving prescriptions.

## B. Prescription Explanation and Digitisation

The prescription interface demonstrates how paper prescriptions could be brought into a digital healthcare workflow.

**Features:**

- Prescription image upload and demonstration samples.
- Simulated text recognition workflow.
- Brand-to-generic medicine mapping.
- Medicine information review.
- Professional verification stage.

The platform also demonstrates patient-friendly explanations of prescribed medicines.

For each available medicine, the patient-facing interface can present:

- Medicine name.
- Recorded purpose.
- Prescribed instructions.
- Before-meal or after-meal information.
- Prescribed treatment duration.

The objective is to make prescription instructions easier for patients to understand without replacing the advice of doctors or pharmacists.

**Current limitation:** The prototype uses simulated OCR. It does not independently recognise and validate real handwritten prescriptions.

## C. Smart Hospital Kiosk

The Smart Kiosk is designed for a vertical 9:16 hospital display.

It provides a guided process through which patients can access their healthcare information without exposing it to other people in public waiting areas.

### Three-stage workflow

**1. Welcome Screen**

Displays a welcome message and QR scanning instruction without showing any medical information.

**2. Patient Authentication**

After a simulated QR scan, the patient is identified and asked to enter a separate PIN.

Medical information remains hidden until authentication.

**3. Authenticated Patient Care View**

After successful authentication, the patient can access available prescription and healthcare information.

### Additional Features

- Patient identity verification demonstration.
- PIN-protected access.
- Medicine purpose explanations.
- Simple prescription instructions.
- Breakfast, Lunch, and Dinner medicine schedule.
- Before-meal and after-meal instructions based on recorded prescription fields.
- Printable medicine timetable.
- Prescribed treatment duration.
- Laboratory test explanations.
- Optional browser-based voice readout.
- 45-second inactivity countdown.
- Automatic session reset.
- Manual Log Out and Clear Screen option.

The kiosk is designed to make healthcare instructions easier to understand, especially for patients who may find conventional prescriptions difficult to follow.

A laboratory test recommendation is not treated as a confirmed diagnosis. The interface explains common purposes of tests and distinguishes general information from the clinician's recorded reason.

## D. Patient Portal

The Patient Portal brings together the patient's available healthcare information and follow-up instructions.

**Features:**

- Digital health identity card.
- Patient information and name-masking preference.
- Available medication information.
- Patient-friendly medicine explanations.
- Daily medication timetable.
- Breakfast, Lunch, and Dinner schedule.
- Before-meal and after-meal instructions.
- Printable medication schedule.
- Prescribed treatment duration.
- Daily treatment completion checklist.
- Available laboratory information and general explanations.
- Next appointment information.
- Live follow-up countdown.
- Recent access events.

The follow-up countdown helps patients see how much time remains before their next scheduled appointment.

The treatment checklist is intended to help patients track their schedule. It does not replace medical advice or independently determine whether a medicine should be continued or discontinued.

# 4. Medication Timetable and Patient Education

One of the central features of Shasthyo Bondhu is making prescription instructions easier to understand.

Instead of relying only on a conventional prescription, the platform presents a structured medication schedule.

| Meal | Medicine | Instructions |
|---|---|---|
| Breakfast | Based on prescription | Before / After meal |
| Lunch | Based on prescription | Before / After meal |
| Dinner | Based on prescription | Before / After meal |

The schedule can include the prescribed treatment duration and a printable format for patients.

The daily completion checklist helps patients track their treatment progress.

All medication timing, dosage, and duration must come from the recorded prescription. The platform does not independently determine doses or modify treatment.

# 5. Laboratory Information and Follow-up

Shasthyo Bondhu aims to make laboratory instructions easier for patients to understand.

When a laboratory test is recorded, the patient-facing interface can explain:

- Name of the test.
- General clinical purpose.
- What doctors commonly investigate using that test.
- Recorded reason for ordering it, where available.
- Relevant follow-up instructions.

For example, an ECG can be explained as a test commonly used to assess the electrical activity and rhythm of the heart.

A test recommendation does not confirm that a patient has a particular disease. Diagnosis and interpretation of results remain the responsibility of qualified healthcare professionals.

The patient portal also displays a countdown to the next scheduled appointment, helping patients keep track of their follow-up dates.

# 6. What Makes Shasthyo Bondhu Different?

- **Connected Outpatient Records:** Designed to make relevant patient records accessible across participating healthcare facilities instead of keeping information isolated in individual institutions.

- **Generic-Based Medication Review:** Identifies potential duplicate medicines by comparing active ingredients rather than relying only on brand names.

- **Paper-to-Digital Bridge:** Recognises the continued use of handwritten and printed prescriptions and provides an assisted digitisation workflow.

- **Privacy-Focused QR Access:** Separates patient identification from medical information. A QR scan alone does not expose the patient's care plan.

- **Patient-Friendly Healthcare Instructions:** Combines medicine explanations, meal-time instructions, printable schedules, laboratory information, and appointment reminders.

- **Follow-up Tracking:** Helps patients remember upcoming appointments and monitor their prescribed treatment schedule.

- **Access History:** Demonstrates how patient-visible access records could improve transparency regarding medical record access.

# 7. Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend application |
| Vite 6 | Development and build environment |
| JavaScript | Application logic |
| Lucide React | Interface icons |
| qrcode.react | QR code interface |
| Browser localStorage | Demonstration data persistence |
| CSS | Interface styling and responsiveness |
| Git | Version control |
| GitHub | Source code repository |
| Vercel | Website deployment |

# 8. Current Prototype Status and Limitations

Shasthyo Bondhu is currently a working frontend demonstration.

### Features Demonstrated

- Four connected application modules.
- Sample doctor authentication.
- Sample patient selection and medical records.
- Medication entry and brand-to-generic matching.
- Duplicate medication and same-class warning demonstrations.
- Simulated prescription digitisation.
- QR-based patient identification demonstration.
- PIN-protected kiosk workflow.
- Patient-friendly prescription information.
- Medication timetable and printing.
- Treatment tracking checklist.
- Laboratory information presentation.
- Appointment and follow-up countdown.
- Patient identity card.
- Name-masking preference.
- Demonstration access history.
- Browser-based voice readout.

### Current Technical Limitations

The following services are not yet implemented as live production systems:

- Real BM&DC credential verification.
- DGHS Shared Health Record integration.
- DGDA medicine catalogue synchronisation.
- Production-grade handwritten prescription OCR.
- Validated clinical AI or NLP services.
- Secure server-side authentication.
- Encrypted medical database.
- Production access-control and audit infrastructure.
- Live hospital and laboratory system integration.
- Clinically validated medication decision-support rules.

The prototype uses fictional demonstration data. Its browser-based authentication and storage mechanisms are not suitable for real patient records or clinical decision-making.

These limitations are recognised as part of the project's future development plan.

# 9. Real-World Implementation and Future Integration

## 9.1 From Prototype to Real Healthcare Platform

The current version of Shasthyo Bondhu demonstrates how a connected outpatient healthcare platform could work through its user interfaces and workflows.

The next stage would involve developing the backend infrastructure, integrating authorised healthcare data sources, and validating the system with healthcare professionals.

The objective is not to replace existing hospital management systems. Instead, Shasthyo Bondhu could act as an interoperability layer that allows authorised healthcare providers to access relevant patient information across participating institutions.

The platform could gradually move from a standalone demonstration to a connected system through institutional partnerships and officially authorised APIs.

## 9.2 Potential Official API Integrations

In a real-world implementation, Shasthyo Bondhu could explore integration with relevant national healthcare infrastructure, subject to government approval, technical availability, and institutional agreements.

### BM&DC: Professional Verification

Potential integration with an authorised BM&DC verification service could help confirm the professional registration status of doctors before granting clinical access.

This would replace the current demonstration doctor allowlist.

### DGHS: Shared Health Record

Integration with the DGHS Shared Health Record infrastructure could potentially support authorised exchange of patient medical information between participating healthcare facilities.

This would help make relevant outpatient records available when patients move between different hospitals and clinics.

### DGDA: Medicine Catalogue

Integration with an approved medicine information source could provide updated information about:

- Generic names.
- Brand names.
- Active ingredients.
- Medicine strengths.
- Dosage forms.
- Relevant medicine classifications.

This would improve the accuracy and maintainability of the medicine matching system.

### Hospital Management Systems

Integration with participating hospital systems could support:

- Patient registration.
- Outpatient visits.
- Prescription records.
- Appointment information.
- Pharmacy workflows.
- Medical history retrieval.

### Laboratory Information Systems

Integration with participating diagnostic facilities could allow authorised retrieval of:

- Laboratory orders.
- Test names.
- Collection dates.
- Verified results.
- Measurement units.
- Reference ranges.
- Reporting laboratory information.

### National Health Identity Infrastructure

When an officially supported patient identity or e-health card service becomes available for integration, Shasthyo Bondhu could explore using it as the foundation for cross-facility patient identification.

All such integrations would depend on official access, data-sharing permissions, technical standards, and institutional approval.

## 9.3 Data Required for Real-World Implementation

For the platform to work across different healthcare facilities, it would require structured and consistent medical information.

| Data Category | Required Data Points |
|---|---|
| Patient Identity | Official Health ID, name, date of birth, contact information, identity verification status |
| Medical History | Previous diagnoses, chronic conditions, allergies, relevant medical history |
| Clinical Visits | Facility ID, doctor ID, visit date, symptoms, clinical notes |
| Prescriptions | Generic name, brand name, strength, dosage form, dose, frequency, meal instructions, treatment duration |
| Medication History | Active and discontinued medicines, start date, end date, prescribing doctor |
| Laboratory Records | Test name, order date, clinical reason, result, unit, reference range, reporting laboratory |
| Appointments | Appointment date, facility, doctor, follow-up reason, appointment status |
| Professional Identity | Verified registration number, professional role, affiliated facility |
| Access Records | User ID, patient ID, facility, access time, action performed, access purpose |
| Patient Preferences | Consent status, preferred language, notification preferences, accessibility settings |

Sensitive information should only be collected when necessary for the intended healthcare purpose.

Data access would be governed by patient rights, applicable law, institutional agreements, and the permissions of the connected healthcare systems.

## 9.4 Proposed Security Architecture

Since the platform would handle sensitive medical information, security must be considered from the beginning of production development.

### 1. Secure Authentication

- Replace demonstration PIN login with secure server-side authentication.
- Verify healthcare professionals through authorised registration services.
- Implement multi-factor authentication for healthcare professionals.
- Provide secure patient authentication and account recovery.
- Use session expiry and appropriate login protection.

### 2. Role-Based Access Control

Different users should only access information required for their responsibilities.

- Doctors: Relevant patient records and clinical information.
- Pharmacists: Relevant medication and prescription information.
- Laboratory personnel: Relevant laboratory orders and results.
- Patients: Their own authorised healthcare information.
- Administrators: Restricted operational and administrative information.

### 3. Encryption and Data Protection

- Use HTTPS/TLS for information transmitted between systems.
- Encrypt sensitive information stored in databases and backups.
- Use secure password hashing such as Argon2id.
- Store cryptographic keys separately from application data.
- Avoid embedding medical information directly inside QR codes.

### 4. Secure QR and Kiosk Sessions

- Generate random, opaque QR identifiers.
- Require server-side patient authentication before releasing medical information.
- Use short-lived sessions and automatic expiry.
- Clear sensitive information from the kiosk when a session ends.
- Prevent access to another patient's information after logout or timeout.

### 5. Audit and Monitoring

- Record who accessed a patient's information.
- Record the healthcare facility and purpose of access.
- Track record creation, modification, and viewing.
- Protect audit logs against unauthorised alteration.
- Establish procedures for detecting and responding to suspicious access.

### 6. Backup and Recovery

- Maintain encrypted backups.
- Test recovery procedures regularly.
- Define data retention and deletion policies.
- Establish a documented incident response process.

### 7. Legal and Regulatory Compliance

Before handling real patient information, the production system would require a formal review against applicable Bangladesh data protection, medical confidentiality, cybersecurity, and healthcare regulations.

The system would also require appropriate patient notices, lawful processing arrangements, consent management where applicable, and institutional approval.

## 9.5 Data Interoperability and Standardisation

For the platform to work across different hospitals, medical information should follow consistent structures and terminology.

Potential standards and approaches include:

- **HL7 FHIR:** For exchanging healthcare information between different systems.
- **ICD-10:** For diagnosis classification where applicable.
- **Standardised Medication Identifiers:** For consistent medicine and active-ingredient mapping.
- **Standardised Laboratory Identifiers:** For consistent test names, measurement units, and results.
- **Common Patient and Practitioner Resources:** For consistent patient, doctor, facility, and visit information.

The final standards and mappings would be selected in coordination with relevant national health authorities and participating institutions.

## 9.6 Practical Implementation Strategy

A gradual implementation would be more realistic than attempting to connect every healthcare facility at once.

### Stage 1: Controlled Demonstration

- Improve the existing frontend prototype.
- Test workflows using fictional records.
- Gather feedback from doctors, pharmacists, and potential patients.
- Validate the medication timetable and patient-facing explanations.
- Improve usability and Bangla language support.

### Stage 2: Single-Facility Pilot

- Develop a secure backend and database.
- Partner with one participating hospital or clinic.
- Integrate with its existing patient registration and outpatient workflow.
- Introduce verified professional accounts.
- Test prescription and appointment workflows with institutional approval.

### Stage 3: Pharmacy and Laboratory Integration

- Connect participating pharmacy systems.
- Synchronise approved medicine catalogues.
- Integrate laboratory orders and verified results.
- Test duplicate medication warnings against validated clinical datasets.

### Stage 4: Multi-Facility Expansion

- Establish approved data-sharing agreements.
- Explore integration with national health infrastructure.
- Expand participation to public and private facilities.
- Improve Bangla support and accessibility.
- Conduct ongoing security and clinical safety assessments.

## 9.7 Clinical Governance and Responsible Use

Shasthyo Bondhu is intended to support communication and continuity of care, not replace healthcare professionals.

- Medicine explanations should be based on verified medicine information and actual prescriptions.
- Dosage and treatment duration must come from an authorised prescription.
- Duplicate medication alerts must be reviewed by a qualified professional.
- OCR-generated prescription information must be verified before entering an official record.
- Laboratory explanations should describe the purpose of a test without presenting an unconfirmed diagnosis.
- AI-assisted features, if introduced, must be clinically validated and monitored.
- Patients must be able to contact their healthcare provider when instructions are unclear.

## 9.8 Long-Term Vision

The long-term vision is to develop Shasthyo Bondhu from an interactive demonstration into a secure, interoperable outpatient healthcare platform.

By connecting patient identity, clinical records, medication history, laboratory information, and follow-up instructions, the platform could help reduce information gaps between healthcare facilities and make medical instructions easier for patients to understand.

The current prototype demonstrates the concept and its user workflows. Real-world implementation would depend on institutional partnerships, authorised API access, secure infrastructure, clinical validation, and compliance with applicable Bangladesh regulations.

# 10. Implementation Roadmap

### Phase 1: Prototype and Workflow Validation (Months 1–3)

- Improve the existing application modules.
- Gather feedback from doctors, pharmacists, and patients.
- Refine the medicine catalogue and prescription workflows.
- Improve Bangla language support.
- Evaluate kiosk usability and patient privacy.
- Define the requirements for a controlled pilot.

### Phase 2: Secure Backend Development (Months 4–9)

- Develop a dedicated backend API.
- Introduce a PostgreSQL database.
- Implement server-side authentication.
- Add role-based access controls.
- Implement secure patient identity and record-sharing mechanisms.
- Improve OCR with mandatory human verification.
- Conduct security and usability testing.
- Prepare for approved institutional integrations.

### Phase 3: Interoperability and Expansion (Months 10–18)

- Explore approved healthcare-system integration.
- Improve medicine catalogue and laboratory information.
- Expand Bangla prescription recognition.
- Develop low-bandwidth access and synchronisation.
- Evaluate controlled pilots across participating healthcare facilities.

# 11. Proposed Evaluation Metrics

The following are proposed evaluation metrics for future controlled pilots, not measured results from the current prototype.

| Category | Evaluation Metric |
|---|---|
| Medication Safety | Percentage of known exact generic duplicates correctly identified in a validated test dataset |
| Prescription Digitisation | Median time required to review and verify a digitised prescription |
| Prescription Completeness | Percentage of prescriptions containing required structured fields |
| Patient Understanding | Percentage of patients able to explain their medicine schedule, purpose, and next appointment |
| Kiosk Privacy | Target of zero medical information disclosures before authentication during security testing |
| Session Management | Reliability of automatic session clearing after inactivity or logout |
| Follow-up Continuity | Change in missed follow-up appointments during a controlled pilot |
| Operational Performance | Time required to retrieve relevant patient medication history |
| Auditability | Completeness of record access and modification logs |

# 12. Risks and Mitigation

| Potential Risk | Proposed Mitigation |
|---|---|
| Incorrect OCR recognition | Confidence thresholds, mandatory human verification, and correction tracking |
| False medication duplicate alerts | Verified generic mapping and professional review |
| Unauthorised access | Server-side authentication, role-based permissions, and audit monitoring |
| Patient data exposure | Encryption, secure QR tokens, short-lived sessions, and privacy controls |
| Poor connectivity | Low-bandwidth design and secure synchronisation |
| Low adoption | Collaboration with doctors, pharmacists, patients, and facility administrators |
| Interoperability challenges | Standardised data structures and approved institutional integration |
| Incorrect patient information | Identity verification and data validation procedures |

# 13. Development Team

Shasthyo Bondhu is developed by a team of students from North South University.

- **Ahnaf Sadeed** - Team Leader
- **Farhana** - Team Member
- **Sanzida Afrin** - Team Member

**North South University**  
Dhaka, Bangladesh.

# 14. Conclusion

Shasthyo Bondhu proposes a practical approach to making outpatient healthcare more connected, understandable, and accessible.

By bringing together medical records, medication review, prescription explanations, hospital kiosk access, laboratory information, and patient follow-up tools, the platform addresses several practical challenges in everyday healthcare.

The current prototype demonstrates how these services could work together through a unified patient-facing experience.

Although the present version is not connected to official healthcare databases or production medical services, its modular design provides a foundation for future development.

With authorised API integration, secure backend infrastructure, institutional partnerships, and clinical validation, Shasthyo Bondhu could gradually evolve into a practical healthcare platform supporting both patients and healthcare professionals in Bangladesh.

**One Identity. Connected Care.**

---

# 15. Project Links

- **Live Application:** https://shasthyo-bondhu.vercel.app/
- **GitHub Repository:** https://github.com/Ahnaf-Sadeed/ShasthyoBondhu

---

**Developed by:**

Ahnaf Sadeed (Team Leader)  
Farhana (Team Member)  
Sanzida Afrin (Team Member)

North South University, Dhaka, Bangladesh.

*Shasthyo Bondhu: Connected Care for Everyone.*
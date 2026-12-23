# Mumbai Civic UX — Marriage Registration Prototype

An independent design proposal for the BMC marriage registration experience, retaining the existing backend concept. Not an official municipal website.

## Demo
Choose **Load sample application** and continue through the seven steps. Switch the marriage law to inspect the alternate set of questions. All data is fictional and remains in memory. Aadhaar, PAN, GST and UIN fields are represented by non-editable demo placeholders; no official applications, identity data collection, payments, analytics or persistent storage.

## Original Form D field inventory review
Reference: https://portal.mcgm.gov.in/irj/portal/anonymous/qlamregistration
- Marriage venue: date, ward, personal law, registration type, place, house number, street 1/2, area 1/2, city, postal code, country, state, residential and office telephone with STD codes, mobile, email.
- Husband and wife: title, first/middle/last name, Marathi name components, other-name components, date of birth, calculated years/months at marriage, birth/adopted religion, marital status, occupation, masked Aadhaar, complete residential and office addresses, contacts, office N/A. Wife’s residence is before/at marriage.
- Witnesses: separate title and name components, relationship, occupation, masked Aadhaar, residential and office address and contacts, office N/A. The two explicitly selected laws display three witnesses. A fourth appears in the legacy form before law selection; retained as a clearly optional demo extension pending BMC confirmation.
- Maharashtra Act 1998: full priest details (name, religion, date of birth, calculated age, residence and contacts).
- Anand Vivah Act 1909: father and mother details for both husband and wife, including name, DOB, calculated age, residence and contacts.
- Payment mode, separate SMS mobile; distinct age and residence proof lists for both spouses and per-witness proof lists; jurisdiction, correct Form D, wedding card, priest signature, photographs, divorcee/widow(er), conversion and Nikahnama checklist responses.
- Additional legacy SAP billing fields are shown in a conditional-style optional section pending confirmation (PAN, GST, Aadhaar/UIN, registered, HSN, SAC, activity code/description, branch).

## Design and implementation
Custom searchable dropdowns and calendar, responsive seven-step form, English/Marathi labels, progressive accordion sections, inline and final review validation, address copying, review-and-edit, illustrative payment/appointment. Country and Indian state lists are modernized demo values; exact SAP code mapping, conditional/mandatory business rules, fee logic, translations and production accessibility need formal BMC validation. Integration would use approved SAP interfaces without replacing the authoritative records or workflows.

## Run or deploy
Static HTML/CSS/JavaScript, no build step or environment variables. GitHub Pages: main branch, root directory.

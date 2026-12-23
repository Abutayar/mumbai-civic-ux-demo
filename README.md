# Mumbai Civic UX — Marriage Registration Prototype

An independent design proposal demonstrating a modern citizen-facing marriage registration interface while preserving the existing BMC backend concept. This is not an official municipal website.

## Demo
Choose **Load sample application** to explore the seven-step flow using fictional information. The prototype has no production connections, payments, analytics, persistent storage, or identity-number collection. Use fictional information only.

## Design
- Responsive, English/Marathi guided form with structured progress and sticky navigation.
- Searchable custom dropdowns and accessible calendar with direct date entry.
- Inline validation, error summaries, optional address copy and witness controls.
- Review-and-edit loop, illustrative payment and appointment confirmation.

## Architecture
Static HTML, CSS and JavaScript. No dependencies or build process. Existing SAP services, validations, administration, payments and certificate generation would be integrated through approved interfaces only after BMC's technical assessment. Actual field parity, legal requirements, fees, conditional rules, translations, accessibility and mobile device testing need formal validation before production.

## Run or deploy
Serve this directory as a static website. On GitHub Pages, publish the main branch, root directory. No environment variables or API keys are required.

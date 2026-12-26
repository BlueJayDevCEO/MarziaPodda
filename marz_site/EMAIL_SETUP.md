# Appointment request flow

The website prepares a brief administrative appointment request locally in the browser, without a backend, provider key or patient data storage. Patients can choose a free 15-minute introductory call or assessment, format and availability, then open their default mail app. The copy-request fallback allows any email provider; Gmail/Outlook web links contain only the practice address and a neutral subject, not patient-entered information. The patient must send their email; the site never claims transmission or confirmation.

No clinical narrative is requested. The practice owner must confirm an appropriate privacy notice and retention policy. A direct submission endpoint is a separate release, requiring a verified, newly scoped mail provider credential, appropriate processor/retention arrangements, abuse controls and an expressly approved synthetic delivery test.

Validate with the contact UI tests, typecheck and build. No live patient or email data is used.

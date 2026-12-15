# Procurement prototype — requirements
Business problem: track purchase requests consistently. Actors: requester, approver and buyer. Scope: single-browser demonstration only, no authentication or production controls.
Workflow: Pending → Approved or Rejected; Approved → Ordered; Ordered → Received. Rejected and Received are terminal. Amount must be positive. All data stays in localStorage. Real deployment would require role-based access, server-side validation, immutable audit history, approval thresholds, supplier master data and segregation of duties.
Acceptance checks: valid request is visible; invalid amount is rejected; transitions cannot skip steps; reload retains records; reset restores sample records.

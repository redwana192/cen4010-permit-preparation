# Source provenance

Source snapshot checked December 6, 2026. The registry is `register.mjs`. Rules are manually curated, not automatically extracted by the classifier.

- **S1**: City of Fort Lauderdale, Roof Permit Checklist, RPC revision 11, revision date February 22, 2024. Official URL: https://www.fortlauderdale.gov/files/assets/public/v/1/development-services/documents/roof_permit_checklist_r11.pdf . Local evidence: `roofing-checklist.pdf` and extracted `roofing-checklist.txt`. SHA-256 of the downloaded PDF: `94a9752c2735287ba20bca7d5acb4c3980df0e043bc3de3e1613c3deef850188`.
- **S2**: City of Fort Lauderdale, Permitting Services FAQ, section “What is a Notice of Commencement?” Retrieved December 6, 2026. https://www.fortlauderdale.gov/Government/Departments/Development-Services/Permitting-Services . The page's cost language differs from S1 at exactly $5,000; the workflow flags that boundary as unresolved.
- **Index**: Official DSD Documents & Forms page links to the roofing checklist and application packet. https://www.fortlauderdale.gov/Government/Departments/Development-Services/DSD-Documents-Forms . Used to locate S1, not as a substitute for its text.

The official checklist explicitly says it is not all-inclusive. This implementation models only seven document categories and selected conditions. It does not decide current legal applicability, independently verify source authority, infer every additional requirement, or interpret a legal conflict. Maintenance requires re-reading current sources and registering a new bundle version. The 30-day freshness limit is a prototype policy.

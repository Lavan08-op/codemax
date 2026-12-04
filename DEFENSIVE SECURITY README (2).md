# Defensive Security & Incident Response

**Prepared by:** Lavanya saini  
**Date:** 4 December 2026

## Overview
This module documents defensive security fundamentals and a structured incident investigation exercise. It covers incident response, SIEM concepts, log monitoring, event correlation, threat detection, Indicators of Compromise (IoCs), endpoint security, firewalls, and Access Control Lists (ACLs).

## Learning objectives
- Explain the incident response lifecycle.
- Understand SIEM, centralized logging, alert triage, and event correlation.
- Recognize common IoCs and suspicious identity, endpoint, and network activity.
- Describe endpoint protection, firewalls, ACLs, and least privilege.
- Analyze a sample incident timeline and recommend response actions.

## Repository structure
```text
Defensive-Security-Incident-Response/
├── README.md
├── docs/
│   └── Defensive_Security_Incident_Response_Lavanya_Saini.docx
├── website/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── screenshots/
    └── README.md
```

## Incident response lifecycle
1. **Preparation:** roles, contacts, policies, tools, backups, and playbooks.
2. **Detection and analysis:** review alerts, correlate logs, validate evidence, and determine scope.
3. **Containment:** limit further impact while preserving evidence.
4. **Eradication:** remove confirmed threats and correct root causes.
5. **Recovery:** restore trusted services and monitor for recurrence.
6. **Post-incident improvement:** document lessons and strengthen controls.

## SIEM and log analysis
A SIEM centralizes events from identity providers, endpoints, firewalls, DNS, and servers. Correlation can reveal patterns that are difficult to recognize from a single log source.

Example detection idea:
- Several failed logins for one account.
- A successful login shortly afterward from the same unfamiliar source.
- A subsequent attempt to access a restricted resource.

This sequence should trigger investigation, not an automatic conclusion that compromise is confirmed. Analysts should validate the account owner, device, MFA events, VPN context, and access logs.

## Sample investigation
The accompanying report contains a simulated case study (IR-2026-004) with fictional log entries and a UTC timeline. The sample indicates suspicious authentication activity followed by a denied restricted-resource access attempt. The evidence does **not** prove that the account was compromised or that restricted data was accessed.

## Safe practical scope
Use only systems you own or have explicit written permission to monitor and test. Use synthetic accounts and data. Do not scan or investigate third-party systems, attempt password attacks, disrupt services, or collect unrelated personal information. Redact credentials, tokens, session identifiers, and personal data from screenshots and reports.

## Website
The `website/` folder contains a small static incident monitoring dashboard with sample events. It is a front-end demonstration only; it does not connect to real endpoints, ingest live logs, or perform security monitoring. All displayed events are illustrative.

### Run locally
Open `website/index.html` in a browser, or serve the folder with a local static web server.

### Publish as a static site
You can publish the `website/` folder using GitHub Pages:
1. Push this repository to GitHub.
2. Open **Settings → Pages** in the repository.
3. Choose **Deploy from a branch**.
4. Select the main branch and `/website` as the folder if the Pages configuration offers that option. If not, place the website files in the repository root or use a `/docs` publishing folder.
5. Save and wait for GitHub Pages to publish. Copy the URL shown in the Pages settings.

A live public URL cannot be generated until the repository is pushed and hosting is enabled in your account.

## Files
- `docs/`: completed learning and incident investigation report.
- `website/`: static dashboard demonstration.
- `screenshots/`: add genuine screenshots from your own local demo if required.

## References
- [NIST SP 800-61 Rev. 2 — Computer Security Incident Handling Guide](https://csrc.nist.gov/pubs/sp/800/61/r2/final)
- [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework)
- [CISA Incident and Vulnerability Response Playbooks](https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks)
- [MITRE ATT&CK](https://attack.mitre.org/)
- [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

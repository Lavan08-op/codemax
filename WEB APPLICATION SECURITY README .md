# Web Application Security

Continue using your existing cybersecurity internship GitHub repository. Add these files to the same repository; do not create a separate repository.

## Objectives
- Understand web applications, HTTP request/response, cookies, sessions, authentication and authorization.
- Study the OWASP Top 10.
- Apply secure coding practices in an authorized sandbox.
- Follow **Identify → Test → Fix → Document**.
- Submit an OWASP analysis, vulnerability report, remediation recommendations and demo walkthrough.

## Structure
```text
docs/   learning notes, OWASP analysis, secure coding checklist, demo walkthrough
lab/    lab scope/setup and test plan
reports/ vulnerability report and remediation recommendations
screenshots/ genuine, sanitized evidence from your own lab
```

## Safety and scope
Test only an application you own, a deliberately vulnerable training app, or a system covered by explicit written permission. Prefer OWASP Juice Shop or WebGoat running locally in an isolated environment. Do not test public websites, college/employer systems, third-party accounts or shared networks without authorization. Do not perform destructive actions, denial-of-service, credential theft or bulk data extraction.

## Workflow
1. **Identify:** define target, scope, roles and expected controls.
2. **Test:** perform low-impact checks only in the approved sandbox.
3. **Fix:** apply or describe the defensive correction.
4. **Retest:** verify the issue is no longer reproducible and normal functionality works.
5. **Document:** record evidence, impact, root cause, remediation and retest.

## Deliverables
- `docs/owasp-top-10-analysis.md`
- `reports/vulnerability-report-template.md`
- `reports/remediation-recommendations.md`
- `docs/demo-walkthrough.md`
- Genuine screenshots in `screenshots/`

Templates are not proof that tests were performed. Never invent findings or outputs. Mark untested items **Not tested**. Redact passwords, cookies, tokens, authorization headers and personal data.

## References
- https://owasp.org/www-project-top-ten/
- https://cheatsheetseries.owasp.org/
- https://owasp.org/www-project-juice-shop/
- https://owasp.org/www-project-webgoat/
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview

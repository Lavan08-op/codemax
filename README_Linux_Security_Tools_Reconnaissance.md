# Linux, Security Tools & Reconnaissance

> **Learning module:** Linux, Security Tools & Reconnaissance  
> **Purpose:** Document Linux fundamentals and introductory, authorized reconnaissance in a controlled lab.

## Overview

This repository contains learning notes, safe lab procedures, command references, and report templates for practicing:

- Linux files, directories, permissions, users, groups, processes, and basic hardening.
- Passive and active reconnaissance.
- DNS/domain information gathering and network enumeration.
- Introductory use of Nmap, Wireshark, Burp Suite, and OWASP ZAP.
- Documentation of observations and security findings from a controlled environment.

**Safety boundary:** All active testing must be limited to `localhost`, systems you own, intentionally vulnerable lab applications, or targets for which you have explicit written authorization. Do not scan public IP addresses, college/company networks, or third-party systems without permission.

## Learning objectives

1. Understand Linux navigation, file operations, permissions, users/groups, processes, and security basics.
2. Explain passive vs. active reconnaissance and perform basic DNS/network information gathering in an approved scope.
3. Understand the purpose of Nmap, Wireshark, Burp Suite, and OWASP ZAP.
4. Build a controlled reconnaissance lab and record reproducible observations.

## Repository structure

```text
Linux-Security-Tools-Reconnaissance/
├── README.md
├── notes/
│   ├── linux-fundamentals.md
│   ├── reconnaissance.md
│   └── security-tools.md
├── lab/
│   ├── setup-and-scope.md
│   └── commands.md
├── reports/
│   └── findings-report-template.md
└── screenshots/
    └── README.md
```

## 1. Linux fundamentals

Linux is a multi-user operating system commonly used for servers, development, and security work.

### Files and directories

| Command | Purpose |
|---|---|
| `pwd` | Print the current working directory |
| `ls -la` | List files, including hidden files and permissions |
| `cd <directory>` | Change directory |
| `mkdir <name>` | Create a directory |
| `touch <file>` | Create an empty file or update its timestamp |
| `cp <source> <destination>` | Copy a file |
| `mv <source> <destination>` | Move or rename a file |
| `cat <file>` | Display file contents |
| `less <file>` | View a file page by page |
| `grep <pattern> <file>` | Search text for a pattern |

### Permissions

Linux permissions are commonly represented for **owner, group, and others**:

- `r` — read
- `w` — write
- `x` — execute

Examples:

```bash
ls -l
chmod 640 sample.txt
chmod u+x script.sh
```

`chmod 640 sample.txt` gives the owner read/write, the group read, and others no permissions. Apply permission changes only to files you own or are authorized to administer.

### Users, groups, and processes

```bash
whoami
id
groups
ps aux
top
```

- A **user** is an account that can access the system.
- A **group** collects users to simplify permission management.
- A **process** is a running instance of a program.
- Use least privilege: avoid running routine tasks as root.

### Basic Linux security practices

- Keep the operating system and packages updated.
- Use strong, unique passwords and MFA where supported.
- Restrict administrative access.
- Review file permissions and running services.
- Use a firewall appropriate to the environment.
- Back up important data.

## 2. Reconnaissance fundamentals

Reconnaissance is the information-gathering stage of a security assessment.

### Passive reconnaissance

Collects information without directly interacting with the target's systems. Examples include reviewing public documentation, public DNS records, and other publicly available sources. Passive does not automatically mean risk-free; respect privacy, law, and organizational policy.

### Active reconnaissance

Interacts directly with a target, for example by sending network probes or checking services. It can be detected and may affect systems, so it requires explicit authorization and a clearly defined scope.

| Passive | Active |
|---|---|
| Uses publicly available information or indirect sources | Sends traffic to the target |
| Usually lower interaction with target infrastructure | Directly interacts with target infrastructure |
| Example: reviewing public DNS records | Example: scanning an approved lab VM with Nmap |

### DNS and domain information

DNS (Domain Name System) maps domain names to records such as IP addresses and mail servers.

Safe example query:

```bash
nslookup example.com
```

You can also use:

```bash
dig example.com
```

Use a domain you own or one explicitly approved for the exercise when collecting assessment data. Public DNS lookups are not permission to test the resolved host.

### Network enumeration

Network enumeration identifies hosts, ports, and services within an approved scope. Record the target, authorization, date/time, tool, command, and result.

## 3. Security tools

### Nmap

Nmap is a network discovery and security auditing tool. In a controlled lab, it can identify hosts, open ports, and service information.

Local-only example:

```bash
nmap -sV 127.0.0.1
```

- `-sV` requests service/version detection.
- `127.0.0.1` is the loopback address of the local machine.

Do not replace the target with an external or shared-network address unless it is explicitly in your approved scope.

### Wireshark

Wireshark is a packet analyzer used to inspect network traffic.

Safe introductory workflow:

1. Open Wireshark on your own device.
2. Select an interface you are authorized to monitor.
3. Start a short capture while generating your own test traffic.
4. Stop the capture and inspect protocol columns and packet details.
5. Avoid capturing other people's traffic or sensitive data.
6. Save only sanitized evidence; packet captures can contain credentials or personal information.

### Burp Suite

Burp Suite is a web application testing proxy. It can help inspect requests and responses from a browser to an application.

Safe workflow:

1. Use a local training application or an application you own.
2. Configure a dedicated test browser to use the proxy.
3. Browse the lab application and inspect the HTTP history.
4. Record observations without testing systems outside the approved scope.

### OWASP ZAP

OWASP ZAP is an open-source web application security testing tool. It can proxy and passively analyze traffic, and it offers active scanning features.

Safe workflow:

1. Start a local training application in an isolated lab.
2. Configure ZAP to access only that lab target.
3. Begin with passive observation.
4. Use active scanning only when the application is intentionally provided for testing and the scope explicitly permits it.
5. Document alerts, evidence, severity, and remediation suggestions.

## 4. Controlled reconnaissance lab

### Suggested environment

- A personal computer.
- A Linux virtual machine or Linux installation.
- An isolated host-only virtual network where possible.
- Optional local training web application, such as OWASP Juice Shop, configured only for local lab use.
- Nmap, Wireshark, Burp Suite Community Edition, and OWASP ZAP.

### Scope and safety checklist

- [ ] I own the device or have explicit written authorization.
- [ ] The target is localhost or an isolated lab VM/training application.
- [ ] The target and permitted activities are written down.
- [ ] No public, college, workplace, or third-party network is included without permission.
- [ ] I will avoid denial-of-service, exploitation, credential attacks, and destructive tests.
- [ ] I will redact personal data, IP addresses, tokens, and credentials from screenshots.
- [ ] I will stop if activity affects systems outside the approved scope.

### Lab procedure

1. Prepare the Linux environment and update it.
2. Record OS version and network interface details.
3. Review users, groups, permissions, and running processes.
4. Perform a DNS lookup for an approved domain.
5. Inspect localhost or an approved lab VM with Nmap.
6. Capture only your own test traffic with Wireshark.
7. Inspect traffic to a local training web application using Burp Suite or OWASP ZAP.
8. Record findings, limitations, and recommended defensive actions.

## 5. Lab record and findings

Use the template in [`reports/findings-report-template.md`](reports/findings-report-template.md). Do not invent results. Include only commands you actually ran and observations you actually verified.

### Evidence to add

Place sanitized screenshots in the `screenshots/` directory. Suggested evidence:

- Linux terminal showing `whoami`, `id`, `ls -l`, and `ps`.
- Nmap output for `127.0.0.1` or your approved lab VM.
- A Wireshark capture of traffic generated by your own test activity.
- Burp Suite or OWASP ZAP showing requests to your local training application.

Add a short caption to each screenshot describing the tool, target scope, and what it demonstrates. Never upload raw packet captures or screenshots containing passwords, tokens, personal data, or unrelated network details.

## 6. Key takeaways

- Linux permissions and account management help control access to system resources.
- Passive and active reconnaissance differ in how they interact with target infrastructure.
- DNS, IP addresses, ports, and services provide basic context about network communication.
- Nmap, Wireshark, Burp Suite, and OWASP ZAP serve different network and web-testing purposes.
- Authorization, scope control, data minimization, and clear documentation are essential in security work.

## 7. References

- Linux manual pages: https://man7.org/linux/man-pages/
- Nmap Reference Guide: https://nmap.org/book/man.html
- Wireshark User's Guide: https://www.wireshark.org/docs/
- Burp Suite documentation: https://portswigger.net/burp/documentation
- OWASP ZAP documentation: https://www.zaproxy.org/docs/
- OWASP Juice Shop: https://owasp.org/www-project-juice-shop/

## Completion status

Update this section honestly as you complete the module:

- [ ] Linux fundamentals reviewed
- [ ] Reconnaissance concepts reviewed
- [ ] Security tools explored
- [ ] Controlled lab configured
- [ ] Practical observations recorded
- [ ] Sanitized screenshots added
- [ ] Findings report completed

---

**Disclaimer:** This repository is for education and authorized defensive testing only. The author does not endorse or permit unauthorized scanning, interception, exploitation, or access to systems or data.

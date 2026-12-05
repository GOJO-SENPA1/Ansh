// Single source of truth for the public site.
// Findings are titles only by choice. Impact details, targets, severities,
// statuses, and per-program outcomes stay in the private records and are not
// in this repository. The capability bars are aggregate counts.

export const identity = {
  "handle": "ansh",
  "name": "ANSH BOHARA",
  "fullName": "Ansh Bohara",
  "role": "Security researcher and bug-bounty hunter",
  "location": "Nepal, remote",
  "started": "Depth over breadth",
  "availability": "Open to internships, research collaborations, and private program invites.",
  "focus": [
    "authentication",
    "access control",
    "server-side trust",
    "AI tooling"
  ]
}

export const stats = [
  {
    "value": "$5k+",
    "label": "Paid bounties",
    "sub": "private programs"
  },
  {
    "value": "27",
    "label": "Findings documented",
    "sub": "titles only"
  },
  {
    "value": "1",
    "label": "Published GHSA",
    "sub": "open source"
  },
  {
    "value": "13",
    "label": "Public writeups",
    "sub": "field notes on Medium"
  }
]

export const findings = [
  {
    "id": "01",
    "title": "Dev token endpoint mints Firebase admin tokens for any user"
  },
  {
    "id": "02",
    "title": "Unauthenticated XSS writes a registry override and captures credentials on the real login page"
  },
  {
    "id": "03",
    "title": "JWT signature never verified on federated login"
  },
  {
    "id": "04",
    "title": "Authenticated proxy into internal APIs exposes every tenant"
  },
  {
    "id": "05",
    "title": "Synced data copy drops entity access rules, exposing 544,456 users"
  },
  {
    "id": "06",
    "title": "Unauthenticated Grafana Loki proxy exposes employee PII and accepts log writes"
  },
  {
    "id": "07",
    "title": "Undocumented GraphQL endpoint leaks beneficial owners home addresses"
  },
  {
    "id": "08",
    "title": "OTP brute force with no rate limit gives account takeover for any phone number"
  },
  {
    "id": "09",
    "title": "Pre-auth PII leak turns a phone number into name, email, and user ID"
  },
  {
    "id": "10",
    "title": "Allowlisted prefix defeats the risk classifier, then the shell runs the rest"
  },
  {
    "id": "11",
    "title": "Policy-engine bypass lets denied MCP tool calls run as allowed"
  },
  {
    "id": "12",
    "title": "Stored XSS through the javascript: scheme escalates to org admin"
  },
  {
    "id": "13",
    "title": "Path traversal escapes the filesystem sandbox for arbitrary file write"
  },
  {
    "id": "14",
    "title": "CORS wildcard trust plus a write mutation exposes customer PII cross-origin"
  },
  {
    "id": "15",
    "title": "CSRF deletes an account with no token and no confirmation"
  },
  {
    "id": "16",
    "title": "Unauthenticated customer lookup returns PII by email address"
  },
  {
    "id": "17",
    "title": "GraphQL subscription BOLA reads and injects any user trip chat"
  },
  {
    "id": "18",
    "title": "Stored XSS in an embeddable widget fires for anonymous visitors"
  },
  {
    "id": "19",
    "title": "Unsandboxed iframe injection serves a full-page phish on a trusted domain"
  },
  {
    "id": "20",
    "title": "Confidential OAuth client secrets shipped in production JavaScript"
  },
  {
    "id": "21",
    "title": "Unauthenticated OData filter injection in a CRM data hub"
  },
  {
    "id": "22",
    "title": "SSRF to AWS metadata through a DNS and IPv6 deny-list bypass"
  },
  {
    "id": "23",
    "title": "Ticket transfer lookup works without authentication"
  },
  {
    "id": "24",
    "title": "Unauthenticated SSRF through KML import"
  },
  {
    "id": "25",
    "title": "Open redirect on the payment domain"
  },
  {
    "id": "26",
    "title": "Server-side paywall bypass mints Pro features for free"
  },
  {
    "id": "27",
    "title": "Email pre-claim locks real owners out of onboarding"
  }
]

export const current = [
  {
    "surface": "Enterprise communications platform",
    "platform": "HackerOne"
  },
  {
    "surface": "Enterprise low-code platform",
    "platform": "HackerOne"
  },
  {
    "surface": "European rail operator",
    "platform": "YesWeHack"
  },
  {
    "surface": "Parcel delivery operator",
    "platform": "YesWeHack"
  },
  {
    "surface": "US telehealth platform",
    "platform": "HackerOne"
  },
  {
    "surface": "Cloud communications platform",
    "platform": "HackerOne"
  }
]

export const disclosures = [
  {
    "id": "GHSA-3wv6-xgp3-3g62",
    "href": "https://github.com/sidclawhq/mcp-guard/security/advisories/GHSA-3wv6-xgp3-3g62",
    "pkg": "sidclaw-mcp-guard",
    "eco": "npm, ≤ 0.1.2",
    "title": "Policy-engine bypass lets denied tool calls be classified allow"
  }
]

export const capabilities = [
  {
    "key": "exposure",
    "label": "Secrets and data exposure",
    "count": 11
  },
  {
    "key": "access",
    "label": "Access control · IDOR / BOLA / BAC",
    "count": 7
  },
  {
    "key": "auth",
    "label": "Authentication · JWT / OIDC / OTP",
    "count": 5
  },
  {
    "key": "xss",
    "label": "Cross-site scripting",
    "count": 4
  },
  {
    "key": "logic",
    "label": "Business logic",
    "count": 4
  },
  {
    "key": "rce",
    "label": "Command injection and sandbox escape",
    "count": 3
  },
  {
    "key": "ssrf",
    "label": "SSRF and cloud metadata",
    "count": 2
  },
  {
    "key": "injection",
    "label": "Injection",
    "count": 1
  }
]

export const tools = [
  "Burp Suite",
  "Caido",
  "ffuf",
  "nuclei",
  "subfinder",
  "httpx",
  "katana",
  "gau",
  "jsluice",
  "arjun",
  "jwt_tool",
  "jadx",
  "apktool",
  "sqlmap",
  "amass",
  "dnsx",
  "interactsh",
  "Playwright",
  "mitmproxy",
  "HackTricks"
]

export const platforms = [
  "HackerOne",
  "YesWeHack",
  "Bugcrowd",
  "Intigriti",
  "GitHub Security Advisories",
  "huntr",
  "WPScan"
]

export const method = [
  {
    "k": "Map",
    "title": "Model the auth boundary first",
    "body": "Who are the roles, where are the tenant lines, how are sessions and tokens minted and checked. Bugs live where that model is only half-enforced."
  },
  {
    "k": "Hypothesize",
    "title": "Theory before tooling",
    "body": "A sequential ID, an internal-looking endpoint, a confidential secret in a public bundle. Each is a testable guess about a shortcut. I test the guess, not a wordlist."
  },
  {
    "k": "Prove",
    "title": "Two accounts, clean repro",
    "body": "No speculation. I reproduce from scratch, confirm the boundary is crossed, and capture the minimum proof a triager can replay in two minutes."
  },
  {
    "k": "Chain",
    "title": "Ask what it enables",
    "body": "A medium reported alone is worth less than the critical it becomes. Open redirect plus OAuth is token theft. Info leak plus SSRF is cloud credentials. I chain before I write."
  }
]

export const about = [
  "I am Ansh, a security researcher and bug-bounty hunter. I work on the parts of an application that decide who is allowed to do what: authentication, sessions, tenant boundaries, and the server-side trust between services.",
  "I get paid per real, exploitable bug. So I map the auth model first, form a theory about the shortcut a developer took, and test it directly. Two accounts. One boundary crossed. The minimum proof a triager can replay.",
  "Most of my work is client-side and API surface: JavaScript bundles, source maps, mobile apps, GraphQL, and AI tooling. The interesting bugs are rarely in the wordlist. They are in the assumption that a check on one path covers every path."
]

export const writeups = [
  {
    "date": "2026-11-13",
    "title": "A pre-auth PII leak affecting every user on a deals platform",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/how-i-found-a-pre-authentication-pii-leak-affecting-every-user-on-a-major-indian-deals-platform-d45d5aa24c12"
  },
  {
    "date": "2026-09-20",
    "title": "From /dummy/token to full account takeover",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/from-dummy-token-to-full-account-takeover-how-a-dev-endpoint-compromised-every-user-on-a-food-d27a377484f1"
  },
  {
    "date": "2026-09-20",
    "title": "An undocumented GraphQL endpoint leaked beneficial owners' home addresses",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/how-i-found-an-undocumented-graphql-endpoint-leaking-home-addresses-of-french-company-owners-eur-8536b9dd0ec1"
  },
  {
    "date": "2026-09-19",
    "title": "An unauthenticated Grafana Loki endpoint exposed employee identities",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/how-i-found-an-unauthenticated-grafana-loki-endpoint-that-leaked-234-employee-identities-1-200-94049fde7e7b"
  },
  {
    "date": "2026-08-06",
    "title": "How a synced data copy leaked user PII",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/how-a-synced-data-copy-leaked-544-000-users-pii-3e200d4e643e"
  },
  {
    "date": "2026-08-04",
    "title": "A BOLA in a government transport app’s real-time API",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/how-i-found-a-250-bola-in-a-government-transport-apps-real-time-api-5c981d6ca480"
  },
  {
    "date": "2026-07-02",
    "title": "Eight people, one door, everybody in",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/eight-people-one-door-everybody-in-a-race-at-the-velvet-rope-9d9a3c1015a6"
  },
  {
    "date": "2026-07-02",
    "title": "The bug I am proudest of is the one I deleted",
    "kind": "essay",
    "href": "https://medium.com/@anshbohra10/the-bug-im-proudest-of-is-the-one-i-deleted-f5d4247232e9"
  },
  {
    "date": "2026-06-26",
    "title": "The bouncer who never read the envelope",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/the-bouncer-who-never-read-the-envelope-e9b580846fa9"
  },
  {
    "date": "2026-06-26",
    "title": "The confidential secret with the discretion of a billboard",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/the-confidential-secret-with-the-discretion-of-a-billboard-0ac48a06df09"
  },
  {
    "date": "2026",
    "title": "I made OpenID Connect stop checking signatures",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/i-made-openid-connect-stop-checking-signatures-and-got-paid-0-for-it-32510d8cbcf0"
  },
  {
    "date": "2026",
    "title": "Sensitive data exposure on Screenly API",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/how-i-found-sensitive-data-exposure-on-screenlys-api-a-bug-bounty-writeup-c21dc7c57d40"
  },
  {
    "date": "2026",
    "title": "The bouncer who frisked everyone and forgot to lock the door",
    "kind": "writeup",
    "href": "https://medium.com/@anshbohra10/the-bouncer-who-frisked-everyone-and-forgot-to-lock-the-door-4d68dcde76e1"
  }
]

export const social = [
  {
    "label": "Email",
    "handle": "anshbohara10@proton.me",
    "href": "mailto:anshbohara10@proton.me"
  },
  {
    "label": "GitHub",
    "handle": "@GOJO-SENPA1",
    "href": "https://github.com/GOJO-SENPA1"
  },
  {
    "label": "LinkedIn",
    "handle": "in/ansh-bohara",
    "href": "https://www.linkedin.com/in/ansh-bohara-47169a344/"
  },
  {
    "label": "Medium",
    "handle": "@anshbohra10",
    "href": "https://medium.com/@anshbohra10"
  },
  {
    "label": "X",
    "handle": "@AnshBohra08975",
    "href": "https://x.com/AnshBohra08975"
  }
]

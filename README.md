# Faro Systems website

A responsive static website concept for a Caribbean systems integration and application modernization company. It includes English and Spanish pages, an engineering journal, three remote job listings and two planned future roles, an email-prepared application form, a browser-only FAQ assistant, and a privacy page. No framework, build step, analytics or external font dependency is required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. The language selector remembers the choice in browser local storage and supports `?lang=es`.

## Configure before publishing

1. In `site-config.js`, set `contactEmail` and `careersEmail` to real company addresses that are monitored. Both forms prepare a message in the visitor’s email app; they do not send messages or upload files themselves. The careers inbox is blank by default.
2. Confirm Faro Systems is an available business name, register/configure the domain, and add the legal entity, jurisdiction and real privacy contact.
3. After choosing the domain, replace the relative `og:image` value in each page with its full HTTPS URL and add canonical/hreflang URLs. The share image is `share-card.png`.
4. Confirm the three roles, location eligibility, contract type, compensation, closing date and hiring contact before advertising externally. The listings describe planned role scopes; no salary, benefits or employment terms have been invented.
5. English and Spanish copy is drafted for review by fluent editors familiar with the Caribbean markets being served.
6. PHP security notices and support dates are time-sensitive. The journal points to official PHP advisories and the support schedule; review those primary pages whenever the article is reused.
7. The company identity and editorial voice are presented without claiming an operating history, client work, metrics, certifications or testimonials. Add only verifiable proof points.

The static assistant uses a small local FAQ map. It is not a generative AI agent and sends no visitor question to an external service. The privacy page describes the current static behavior and should be reviewed against the final hosting provider and legal entity.

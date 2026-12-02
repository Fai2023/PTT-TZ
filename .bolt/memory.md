# Project memory

## Product intent & audience

- Project is a business/company website referred to as "Phoenix"
- Business operates in Tanzania (contact numbers use +255 country code)
- Has a sales/contact focus with multiple contact numbers listed

## Brand personality & voice

- Not yet inferred in detail; project references `.bolt/prompt` for global design voice instructions

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons
- Stock imagery from Unsplash via direct URLs only
- Contact section displays phone numbers for office and sales contacts
- Design intent leans production-grade, non-templated (per `.bolt/prompt`)

## Decisions, constraints & rationale

- John's incorrect phone number (0754770777) was removed and replaced with office number: **+255 763 001 100**
- Paschal's old number was removed and replaced with: **+255 758 199 408**
- At least one other sales contact number remains in the section and was intentionally left unchanged
- Constraint: no extra UI/icon packages beyond defaults unless explicitly requested

## Open questions & assumptions

- Full scope of the Phoenix website (other pages, services, branding details) not yet established
- Exact structure of the contact section (labels, ordering, additional contacts) beyond the updated entries is unknown
- Assumption: phone numbers should remain static text in the UI rather than being sourced from a config file or CMS
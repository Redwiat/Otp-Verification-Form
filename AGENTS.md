# Project guidance

- Keep the UI templates dependency-free, self-contained and responsive; preserve the existing playground.
- Use manifest.json to select a template, then adapt the named file in templates/.
- Templates are demonstrations, not authentication implementations. Never add client-side production OTP verification, hardcoded production secrets, tracking or credential collection.
- Keep semantic markup, labels, visible focus, status announcements, mobile input hints and keyboard access.
- Preserve license notices and real attribution. Do not add promotional badges or assistant branding.
- Document new templates in the manifest and gallery; add checks for new behaviors.
- Review provider documentation before replacing demo logic. Do not send credentials or real codes to an AI model.

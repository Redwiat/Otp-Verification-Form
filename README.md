# Verification Form Kit

Free, standalone OTP, two-factor authentication and account verification UI templates in HTML, CSS and JavaScript. Download a single file, open it in your browser, and adapt it to your application. No package manager, external fonts, API keys or paid account required.

[Template gallery](https://redwiat.github.io/Otp-Verification-Form/gallery.html) (GitHub Pages must be enabled) · [Interactive OTP playground](https://redwiat.github.io/Otp-Verification-Form/) · [Template manifest](manifest.json) · [Integration guide](docs/integration.md)

## Template library

| Template | Type | File |
| --- | --- | --- |
| Email verification | Email, 6 digits | [HTML](templates/email-classic.html) |
| Minimal email code | Email, 6 digits | [HTML](templates/email-minimal.html) |
| Mobile SMS code | SMS, 4 digits | [HTML](templates/sms-mobile.html) |
| Split-panel SMS | SMS, 6 digits | [HTML](templates/sms-split.html) |
| Dark authenticator | Authenticator, 6 digits | [HTML](templates/authenticator-dark.html) |
| Console authenticator | Authenticator, 6 digits | [HTML](templates/authenticator-console.html) |
| Eight-digit code | OTP, 8 digits | [HTML](templates/eight-digit.html) |
| Checkout verification | OTP, 6 digits | [HTML](templates/checkout-code.html) |
| New device verification | OTP, 6 digits | [HTML](templates/new-device.html) |
| Original green | OTP, 4 digits | [HTML](templates/green-original.html) |
| Compact code form | OTP, 6 digits | [HTML](templates/compact-otp.html) |
| High-contrast code | OTP, 6 digits | [HTML](templates/high-contrast.html) |
| Recovery code | Recovery | [HTML](templates/recovery-code.html) |
| Dark recovery code | Recovery | [HTML](templates/recovery-dark.html) |
| Email sign-in link | Link | [HTML](templates/magic-link.html) |
| Password reset request | Link | [HTML](templates/password-reset.html) |
| Email change request | Link | [HTML](templates/email-change.html) |
| Passkey prompt | Passkey | [HTML](templates/passkey-prompt.html) |

The separate playground has six switchable designs and three OTP lengths (18 combinations). The gallery has 18 individual HTML files covering email and SMS codes, authenticator codes, recovery codes, email-link requests and a passkey prompt.

## Quick start

1. Download the repository using **Code → Download ZIP**, or clone it:
   `git clone https://github.com/Redwiat/Otp-Verification-Form.git`
2. Open `gallery.html` to browse and download templates, or `index.html` to use the playground.
3. Copy a file from `templates/` into your own project. Each file includes its styles and demo behavior.

The UI examples use native inputs, labels, keyboard focus, paste handling, numeric keyboard hints, and status announcements. The code examples support leading zeroes and a sample resend countdown where relevant.

## Connect to your application

Read the [integration guide](docs/integration.md) for a provider-neutral API contract and production security requirements. The [machine-readable manifest](manifest.json) and [project guidance](AGENTS.md) make templates easy to discover and adapt with coding tools.

**These are UI demonstrations, not real authentication.** They do not send messages, issue or verify real codes, request device credentials, or authenticate accounts. Never use demo comparisons in production. Never paste real credentials into a demo.

## Repository structure

- `templates/`: 18 independent HTML templates.
- `gallery.html`: searchable template library.
- `manifest.json`: template metadata.
- `index.html`, `style.css`, `script.js`: interactive OTP playground.
- `docs/integration.md`: integration and security guidance.
- `tests/check.mjs`: structural and input-helper checks.
- `AGENTS.md`: project conventions for contributors and coding tools.

Run the checks with a recent Node.js version: `node --test tests/check.mjs`.

## License

MIT. Free for personal and commercial use, including modification and redistribution under the license terms. Preserve the copyright and license notice. See [LICENSE](LICENSE). Original project branding: [Ocoxe](https://ocoxe.com).

## Contributing

Report bugs with a browser, device, template name and steps to reproduce. Do not include real codes, tokens or personal data. Small, practical contributions are welcome.

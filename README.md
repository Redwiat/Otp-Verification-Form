# OTP Verification Form in HTML, CSS and JavaScript

A small collection of one-time password (OTP) input designs for login, email verification and two-step verification screens. Built with plain HTML, CSS and JavaScript, without a package manager or external dependencies.

[Open the demo](https://redwiat.github.io/Otp-Verification-Form/) (requires GitHub Pages to be enabled) · [Report an issue](https://github.com/Redwiat/Otp-Verification-Form/issues)

## Pick a design

| Design | Use case |
| --- | --- |
| Classic | General account verification |
| Minimal | A simple sign-in flow |
| Split panel | A branded verification screen |
| Dark | Dark-themed applications |
| Compact | Small layouts and embedded forms |
| Original green | Updated version of the original design |

Each layout supports 4, 6 and 8 digits. For example, append `?variant=dark&length=6` to the demo URL to open the dark six-digit form.

## What the example does

- Uses a native text input with a numeric mobile keyboard and one-time-code autocomplete hints.
- Accepts pasted codes, including codes formatted with spaces or hyphens.
- Keeps leading zeroes and filters non-numeric characters.
- Shows success and error feedback, and a 30-second resend countdown.
- Includes visible keyboard focus, a labelled input and live status messages.
- Runs locally without a server, API key, font download or JavaScript framework.

## Run locally

```sh
git clone https://github.com/Redwiat/Otp-Verification-Form.git
cd Otp-Verification-Form
```

Open `index.html` in your browser. Select a design and code length, then use the demo code shown beside the preview.

## Use in your own project

The example consists of three files:

- `index.html` — page and form markup.
- `style.css` — layouts, theme variables and responsive styling.
- `script.js` — numeric input, demo verification, resend countdown and theme selection.

Choose a layout using the `data-variant` attribute on the stage element and adapt the CSS custom properties to your brand. Keep the input label and status region when integrating the form.

### Important: this is a UI demo, not an authentication system

The example compares against a publicly displayed test code. It does not send SMS or email, create sessions, or secure an account. In production, generate and verify codes on your server; bind them to a session or account, expire them, limit verification and resend attempts, and invalidate a code after use. The browser countdown is not a security control.

## Contributing

Bug reports and small, focused improvements are welcome. Describe the browser and device if reporting an input or layout issue. Please do not include real OTPs or personal information in issues.

## License and credits

The original README described this project as MIT licensed, but the license file is missing from the repository. Confirm the applicable license and attribution before redistributing. Original project branding: [Ocoxe](https://ocoxe.com).

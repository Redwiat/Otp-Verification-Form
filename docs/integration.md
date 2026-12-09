# Integrating verification screens

The templates are frontend examples. Keep authentication decisions on a trusted server or identity provider.

## Replace demo handlers

1. Choose a template from `manifest.json`.
2. Remove the embedded demo comparison, demo code, and success simulation.
3. Use your authentication provider's documented challenge and verification APIs. Never send an OTP to an AI service.
4. Render pending, invalid, expired, success, network error, and rate-limit states using the status region.
5. Let the server decide whether a code is valid and whether a resend is allowed.

Example client contract (illustrative, not a hosted API):

```js
async function verifyCode({ challengeId, code, csrfToken }) {
  const response = await fetch("/api/verification/verify", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
    body: JSON.stringify({ challengeId, code })
  });
  if (response.status === 429) return { status: "rate-limited" };
  if (!response.ok) return { status: "unverified" };
  const result = await response.json();
  return result.verified === true ? { status: "verified" } : { status: "unverified" };
}
```

Implement the endpoint with your framework and provider. Use TLS, CSRF protections where applicable, server-side challenge/session binding, short expiry, attempt and resend limits, single-use codes, and secure session creation. Never log codes, recovery secrets or passkey credentials. Do not treat the demo countdown as enforcement.

For email links use a server-generated, short-lived, single-use token and neutral responses that avoid account enumeration. For authenticator codes use a vetted TOTP implementation on the server. For passkeys use your provider or a maintained WebAuthn library with server-generated challenges, relying-party and origin validation, and server-side signature verification. The passkey UI does not implement WebAuthn.

## Integration with coding assistants

Provide `manifest.json`, the selected standalone HTML file, and this guide to your coding assistant. Specify your framework, actual identity provider, API contracts, accessibility requirements and expected error states. Ask it to preserve the visual tokens and replace only the demo behavior. Review the generated integration and test it against a test account. No assistant, model key or paid service is needed to use the library.

Never include real codes, tokens, passwords, personal data or provider secrets in prompts.

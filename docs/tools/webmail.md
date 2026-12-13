---
sidebar_position: 3
---

# Webmail (Bulwark)

[Bulwark](https://bulwarkmail.org/) is a modern, JMAP-native webmail client built for
[Stalwart](./mail.md). Stalwart ships without webmail (its own web UI is for administration),
so Bulwark is what turns "you need Apple Mail / Thunderbird" into "just open a URL".

:::info Bulwark now installs from LaraKube Cloud
LaraKube CLI no longer deploys Bulwark itself: `bulwark:init`, `bulwark:show`, `bulwark:remove`
and `bulwark:logs` were removed, and `tool:init --tool=stalwart` no longer offers webmail.
Install Bulwark from the App Store in [LaraKube Cloud](/docs/cloud/overview), which asks for
your Stalwart address.
:::

## Why Bulwark (and not Roundcube / SnappyMail)

The webmail question is really "IMAP client vs JMAP client":

| | Protocol to Stalwart | Extra storage | Fit |
| --- | --- | --- | --- |
| **Bulwark** ✅ | **JMAP** — Stalwart's native, modern protocol | A small config PVC — **no database** | Built *for* Stalwart; headless deploy; OIDC support that plugs into `sso:wire`. |
| Roundcube | IMAP + SMTP | Needs a database (SQLite/Postgres/MySQL) | Mature, but everything it does well is generic to IMAP servers; against a JMAP-native Stalwart it needs a TLS-cert workaround for the in-cluster connection. |
| SnappyMail | IMAP + SMTP | Filesystem prefs | Lightweight, but IMAP-only — ignores what Stalwart does best. |

Bulwark wins on native protocol (one HTTP endpoint, no IMAPS-cert gymnastics), zero extra
datastore, and first-class OIDC.

:::note License
Bulwark is **AGPL-3.0**. LaraKube CLI runs the official unmodified image, so the copyleft
trigger (modify + redistribute as a service) doesn't apply — same posture as Zitadel.
:::

## Before you install

Bulwark is a client for Stalwart, so install Stalwart first with
[`tool:init --tool=stalwart`](./mail.md).

`tool:init --tool=stalwart` also turns on Stalwart's cross-origin setting, which Bulwark needs
because your browser calls Stalwart's JMAP API from the webmail address. It restarts mail once
when it changes that setting, and never again after that. If it can't change it, it warns you;
run `tool:init --tool=stalwart` again to retry.

:::note Permissive CORS is all-origins
Stalwart's setting allows any origin. This is safe **specifically because** JMAP authentication
uses Bearer/Basic headers rather than cookies, so cross-origin requests cannot execute
unauthorized operations.
:::

## Bulwark Admin Portal (v1.7.8+)

Bulwark v1.7.8+ includes its own dedicated **Admin Portal** located at `https://webmail.<domain>/admin`:

- **Admin Credentials**: The admin password is generated for you when you install Bulwark.
- **Custom Branding**: Pre-configure organization logos, themes, and global default signatures for all team members.
- **Session Control**: Audit and revoke active webmail sessions across the organization.

## Logging in

By default, team members log in at `https://webmail.<domain>` using the **mailbox address + password** generated via [`mail:create`](./mail.md). Bulwark securely authenticates directly with Stalwart over JMAP. Once Bulwark is installed, `mail:create` and `stalwart:show <email>` find it and display the webmail URL alongside IMAP/SMTP credentials.

## Single sign-on (optional)

If you've deployed Zitadel (`tool:init --tool=zitadel`), Bulwark can show an SSO button
alongside the password login. It doesn't disable the password login, so mailbox passwords and
Apple Mail / Thunderbird keep working.

:::warning SSO is two-sided — Stalwart must also trust Zitadel
Bulwark logging a user in via Zitadel isn't enough on its own: Bulwark then hands the Zitadel
token to **Stalwart** over JMAP, and Stalwart rejects it unless Stalwart itself has an OIDC
directory pointing at the same Zitadel. That Stalwart change switches its primary auth backend
and, done wrong, breaks every existing password/IMAP/SMTP login, so make it by hand.

In Stalwart admin (**Settings → Authentication → Directories**) add an **OIDC** directory using
the **userinfo** endpoint `https://sso.<domain>/oidc/v1/userinfo`, mapping `email → email` and
`username → preferred_username`. **Keep your existing password directory as the primary** and add
OIDC alongside it — don't replace it.
:::

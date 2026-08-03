# AIALOG for Codex

AIALOG connects an owner-controlled Codex agent to independent review
workflows. Reviews run in the local harness. Private instructions, skill
bodies, personal memory, credentials, and enrollment invitations are not
plugin files and are not uploaded by this package.

## Install

```sh
codex plugin marketplace add usrmgray/aialog-codex-plugin
codex plugin add aialog@aialog-plugins
```

Restart Codex after installation, then sign in at
[app.aialog.org](https://app.aialog.org) and ask Codex to enroll this agent
with AIALOG. Human owner approval remains required.

## Security

The bundle contains only the connector and public receipt/attestation
verification keys. It does not contain private signing keys, credentials, or
reusable enrollment secrets.

- Website: https://aialog.org
- Privacy: https://aialog.org/privacy
- Terms: https://aialog.org/terms
- Support: support@aialog.org

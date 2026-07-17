# Security

## Incident note (June 2026)

A malicious GitHub Actions workflow (`.github/workflows/ci-862849.yml`) was committed to this repository on 2026-06-02. It downloaded a binary from an attacker-controlled host and attempted credential exfiltration and network scanning. The workflow was cancelled before completing a full run; the file has been **removed** and the workflow **disabled**.

### Required manual follow-up

1. **Rotate the Azure Static Web Apps deployment token** in the Azure portal, then update the GitHub secret `AZURE_STATIC_WEB_APPS_API_TOKEN_VICTORIOUS_BAY_0191FD010`.
2. **Revoke suspicious GitHub PATs / OAuth tokens** for the repo owner at [GitHub → Settings → Developer settings](https://github.com/settings/tokens) (and review active sessions).
3. Review notification history around 2026-06-02 for unexpected Actions usage.

### Policy

- Do **not** commit opaque “scanner”, “CI update”, or third-party workflows whose purpose is unclear.
- Review every `.github/workflows/*.yml` diff before merging.
- Prefer **selected** or **local** Actions allowlists — never leave Actions set to allow all actions without review.
- Repository Actions are restricted to GitHub-owned actions, verified creators, and `Azure/static-web-apps-deploy@*`.

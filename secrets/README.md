# secrets/

Local-only directory for credential files that must never be committed. This folder is tracked by git (via `.gitkeep`); its `*.json` contents are gitignored.

## Firebase service account

1. Firebase Console → Project Settings → Service Accounts → **Generate new private key**.
2. Save the downloaded file here as `firebase-service-account.json`.
3. Confirm `.env`'s `FIREBASE_SERVICE_ACCOUNT_KEY` points at `./secrets/firebase-service-account.json` (the default in `.env.example`).

Never commit this file or paste its contents into chat, issues, or PRs.

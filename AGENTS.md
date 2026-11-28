# AGENTS
- Dashboard pages live under src/routes/_authenticated (login required); /auth is the only public page. Why: all data is per-user.
- App data is stored per user as JSON blobs in the app_state table via usePersistent (src/lib/store.ts). Why: keeps page code simple while syncing across devices.

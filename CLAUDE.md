# Esteban Moreno Media — Claude Entry Point

The canonical repository instructions are in [AGENTS.md](AGENTS.md). Read that file, then `.ai/handoff.md`, before acting.

Claude-specific expectations:

- Treat `/Users/gonzalo/obsidian-wiki/client-esteban-media/` as the durable project source of truth.
- Preserve the verified business facts and claim restrictions in `AGENTS.md`.
- Use focused diffs and conventional commits.
- Run `pnpm check` before requesting merge.
- Every price or product change in `lib/pricing.ts` gets a line in `docs/historial-de-precios.md` via `pnpm precios:registrar` (see AGENTS.md).
- Update the engineering handoff and Obsidian status after substantive work.

Do not revive historical assumptions that the domain is unpurchased, the app is pre-scaffold, or production has no users. The canonical site is live at `https://estebanmorenomedia.com`.

# Updating the package

Use Node 22.12 or newer. Run npm ci --ignore-scripts. Edit canonical SKILL.md files under plugins/onfinality-web3/skills. Each must work when copied alone.

1. Review the public page for each network and the protocol documentation in catalog/sources.json. Verify exact URL, chain ID, environment, transport, method and evidence date. Update the reviewed subset and restricted parameter examples. Never infer a new URL from its slug. The importer implements only the already reviewed standard HTTPS pattern.
2. To compare a public website content export, run `node scripts/import.mjs /path/to/networks > /tmp/candidate.json` then `diff -u catalog/networks.json /tmp/candidate.json`. Input consists of one public JSON file per reviewed key. Accept only reviewed changes. Do not import prose, customer records, private hosts, node configuration or logs. Keep unknown capabilities explicit. An incompatible schema needs a new version.
3. Run `npm run build` to regenerate manifests and per-skill references, then `npm test`. Keep the last reviewed snapshot if a source is unavailable. Mark it stale after 30 days and recheck all rows before advancing the date.
4. For behavior changes repeat the paired review in docs/review.md. Check both client installs in disposable profiles and inspect the diff before opening a PR. Do not publish or submit listings from CI.

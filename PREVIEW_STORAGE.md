# SAND REMOVE preview storage

This branch stores immutable, temporary browser-playtest builds under `previews/pr-N/<full-commit-sha>/`.

- It is not the production source branch.
- The trusted preview publisher writes new previews here and expires entries after 14 days.
- GitHub Pages deployments assemble the current production site from `main` and copy this branch's `previews/` directory into the deployed snapshot.
- Do not edit game source or use this branch for normal development.

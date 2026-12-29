# Changelog

## 3.2.9 - 2026-12-29

- Importing the ES module build from node -e, node -p or a script piped to Node no longer resolves files and dependencies from the current directory (or crashes); it now behaves as it does from a script file.

## 3.2.8 - 2026-12-28

- The `extensions` option is now honoured (it was silently ignored).

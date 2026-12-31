# Coding Conventions

## Affecting Developer, not Code

- 8 space indentation
- folder/directory organization refer to FILE_CONVENTIONS.md

## Affecting Code, not Logic

- code order in classes: imports, private attributes, public attributes, getters, constructor, private methods, public methods
- code order in scripts: major comments heading, imports, code split by category/responsibility with categories ordered by most to least importance (make sure code used by others comes first) (order: "private" vars, exported/"public" vars, functions)

## Affecting Code

- make sure to include `.ts` extension in imports to avoid not-found errors after transpiling into javascript
  - (delete dist/ folder so vscode doesn't import `.js`)

## Affecting Code, not Major Logic

- backtick/grave-accent (`) for sentences using quotes (e.g UI text)
  - avoid complex logic inside of formatting box
  - don't use fstring for string conversion, use builtin string conversions and JSON.stringify()
- double-quote (") for changeable strings, non-import paths, sentences, and/or debug messages when possible
- single-quote (') for important constant strings that do not involve logic (JS/TS keywords, builtins, import paths)

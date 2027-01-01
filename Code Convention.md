# Coding Conventions

## Top Principles and Goals

- **optimized**
- **modular**
  - E.g reuse code for 2D tower defense game project
  - Project is easy to collaborate on (focus case: collaborators have access to codebase)
  - Code easy to be reused for future projects with minimal rewrite
- **Model-View-Controller** design pattern
  - keep rendering actual game-logic layer separate
  - Game managers and core engines are separate from game objects
- **Single responsibility** principle
  - Avoid God-classes
  - Each class/interface should serve one purpose and that only
  - E.g an Entity should only be responsible for simulation layer data and self state, not for render layer responsibilities such as rendering itself
  - **Don’t spam**
    - when separating/decoupling something, think: "will these responsibilities/models ever exist separately from each other (games in general, not this project specifically)?"
    - by *unneccessarily* adding layers, you're DTM and making bloat
  - Remember impl'ed interfaces for low(est)-level classes can be innate methods/attributes

## Affecting Developer, not Code

- 8 space indentation
- folder/directory organization refer to FILE_CONVENTIONS.md
- Take Google (AI) and other LLMs with grain of salt, if used at all; documentation and StackOverflow take priority before AI in terms of trust
- All classes, functions, loops, conditions are commented
  - Don’t document/comment excessively
  - if it can be inferred "even one were hungover and running on 3 hours of sleep" then you prob don't need to document it
- All names under 16 characters
- 8 space indent, no more than 3 layers of nesting (if not enough space, you’re writing bad code)
- No mega commits--make commits regularly and separate commits into “per-change” instead of “per-snapshot”
- Summarize commits and commit messages under 50 characters; if need more words, you’re making too large of a commit

## Affecting Code

- code order in classes: imports, private attributes, public attributes, getters, constructor, private methods, public methods
- code order in scripts: major comments heading, imports, code split by category/responsibility with categories ordered by most to least importance (make sure code used by others comes first) (order: "private" vars, exported/"public" vars, functions)
- make sure to include `.ts` extension in imports to avoid not-found errors after transpiling into javascript
  - (delete dist/ folder so vscode doesn't import `.js`)
- backtick/grave-accent (`) for sentences using quotes (e.g UI text)
  - avoid complex logic inside of formatting box
  - don't use fstring for string conversion, use builtin string conversions and JSON.stringify()
- double-quote (") for changeable strings, non-import paths, sentences, and/or debug messages when possible
- single-quote (') for important constant strings that do not involve logic (JS/TS keywords, builtins, import paths)

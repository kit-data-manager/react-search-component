# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.5.0] - 2026-12-21

### Breaking Changes
- Removed the `dark` prop from `ReactSearchComponent`, `RelationsGraphModal`, `RelationsGraphProvider` and `RelationsGraph`. Dark mode is activated automatically based on CSS.
- The utility hook `useAutoDarkMode` is removed and no longer exported
- Minimum required Node.js version is now 22

### Added
- Added the option to add a "Try AI Search" button to the search box that calls a function with the current search term, for redirecting to an AI search service
# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [1.3.19](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.18...v1.3.19) (2026-12-26)


### Bug Fixes

* keep controlled modals open during React effect replay ([dde3ad0](https://github.com/Nareshdabbar/devcore-ui/commit/dde3ad06be594b2dd772801c01d3342be795c1ee))

### [1.3.18](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.17...v1.3.18) (2026-12-10)

### [1.3.17](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.16...v1.3.17) (2026-12-10)

### [1.3.16](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.15...v1.3.16) (2026-11-29)

### [1.3.15](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.14...v1.3.15) (2026-11-29)

### [1.3.14](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.13...v1.3.14) (2026-11-29)

### [1.3.13](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.12...v1.3.13) (2026-10-18)


### Bug Fixes

* align badge and radio styles with theme tokens ([8c60bbf](https://github.com/Nareshdabbar/devcore-ui/commit/8c60bbf4960b400eb70055357dcb44f7a9f840a5))

### [1.3.12](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.11...v1.3.12) (2026-10-18)

### [1.3.11](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.10...v1.3.11) (2026-10-16)

### [1.3.10](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.9...v1.3.10) (2026-10-14)

### [1.3.9](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.8...v1.3.9) (2026-10-14)

### [1.3.8](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.7...v1.3.8) (2026-10-13)


### Bug Fixes

* **checkbox:** make text line height configurable ([66591eb](https://github.com/Nareshdabbar/devcore-ui/commit/66591ebbc25c47b137594806d32f075ad6459db6))
* **checkbox:** normalize default text line height ([6b14799](https://github.com/Nareshdabbar/devcore-ui/commit/6b14799f848d1c595bca5d5bc7036b4c6cf4e62d))

### [1.3.7](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.5...v1.3.7) (2026-10-09)

### [1.3.5](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.4...v1.3.5) (2026-10-09)

### [1.3.4](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.3...v1.3.4) (2026-10-07)

### [1.3.3](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.1...v1.3.3) (2026-10-07)

### [1.3.2](https://github.com/Nareshdabbar/devcore-ui/compare/v1.3.1...v1.3.2) (2026-10-07)

### [1.3.1](https://github.com/Nareshdabbar/devcore-ui/compare/v1.2.0...v1.3.1) (2026-10-07)


### Bug Fixes

* update components and release workflow ([7052b1c](https://github.com/Nareshdabbar/devcore-ui/commit/7052b1c846bf533c569ec69729bfcd2ceac49c59))

## [1.2.0](https://github.com/Nareshdabbar/devcore-ui/compare/v1.0.3...v1.2.0) (2026-09-20)


### Features

* release 1.1.0 ([c37df57](https://github.com/Nareshdabbar/devcore-ui/commit/c37df579465ba13b88025ca0eaf42e05c42cc849))

### [1.0.3](https://github.com/Nareshdabbar/devcore-ui/compare/v1.0.2...v1.0.3) (2026-08-31)


### Bug Fixes

* correct theme variables filename ([94776ef](https://github.com/Nareshdabbar/devcore-ui/commit/94776ef72a909f84f42bcabaee4f2aff607f6429))

### [1.0.2](https://github.com/Nareshdabbar/devcore-ui/compare/v1.0.1...v1.0.2) (2026-08-31)


### Bug Fixes

* update repository url ([9ea4f67](https://github.com/Nareshdabbar/devcore-ui/commit/9ea4f67009386339b2f6751bb9c514741e70da3d))

### [1.0.1](https://github.com/naresha-dev/devcore-ui/compare/v1.0.0...v1.0.1) (2026-08-30)

### [0.2.63](https://github.com/naresha-dev/devcore-ui/compare/v0.2.62...v0.2.63) (2026-08-23)

## [1.0.0](https://github.com/naresha-dev/devcore-ui/releases/tag/v1.0.0) (2026-08-30)

### Features

* **text:** semantic typography variants (title, sectionTitle, subsection, body, bodySmall, small, caption) for project-friendly usage
* **button:** expanded button variants from 4 to 8 (added success, warning, info, soft)
* **accessibility:** improved form components with WCAG 2.1 AA compliance
  - Added `aria-invalid` attribute for error states
  - Added `aria-describedby` for error/helper text associations
  - Proper `id`/`htmlFor` connections in all form fields
  - Support for `helperText` prop across all form components
* **form:** all form components now support custom `id` prop for flexible integration
* **theme:** cleaned up typography variables - removed duplication, kept only semantic variants

### Changes

* **text:** simplified Text component API - semantic variants cover 95% of use cases
* **theme:** removed unnecessary HTML-based typography variables (--typography-h1/h2/h3)
* **theme:** removed breakpoint variables - projects handle responsive design via clamp() or media queries

### Breaking Changes

* **text:** `size` and `weight` props removed (semantic variants already include these)
* **theme:** HTML-based typography variables replaced by semantic variants

### Bug Fixes

* Fixed duplicate typography variable definitions
* Removed redundant CSS classes
* Removed unused theme variables (breakpoints)

### Migration Guide

**Before (Old API):**
```tsx
<Text variant="h2" size="2xl" weight="bold">Title</Text>
```

**After (New API):**
```tsx
<Text variant="sectionTitle">Title</Text>
```

Projects control fonts globally via theme:
```scss
:root {
  --typography-title-fontSize: clamp(28px, 5vw, 36px);
  --typography-body-fontSize: clamp(14px, 2.5vw, 18px);
}
```

### [0.2.62](https://github.com/naresha-dev/devcore-ui/compare/v0.2.61...v0.2.62) (2026-08-23)

### [0.2.61](https://github.com/naresha-dev/devcore-ui/compare/v0.2.60...v0.2.61) (2026-08-20)

### [0.2.60](https://github.com/naresha-dev/devcore-ui/compare/v0.2.59...v0.2.60) (2026-07-26)


### Bug Fixes

* fixed readme filet ([6d7a2a7](https://github.com/naresha-dev/devcore-ui/commit/6d7a2a70f973c7ba0ecb3dbef52bd0424548bfda))

### [0.2.59](https://github.com/naresha-dev/devcore-ui/compare/v0.2.58...v0.2.59) (2026-07-26)


### Bug Fixes

* fixed readme filet ([1f4ca8a](https://github.com/naresha-dev/devcore-ui/commit/1f4ca8a0b4f6c960b7c2c02295d4402ea7ac5f11))

### [0.2.58](https://github.com/naresha-dev/devcore-ui/compare/v0.2.57...v0.2.58) (2026-07-26)


### Bug Fixes

* fixed readme filet ([1fc7e9f](https://github.com/naresha-dev/devcore-ui/commit/1fc7e9f88e7bd863b83975ad604e1fa3d4536bb9))

### [0.2.57](https://github.com/naresha-dev/devcore-ui/compare/v0.2.56...v0.2.57) (2026-07-26)


### Bug Fixes

* **styles:** support css modules and subpath styles export ([5f54171](https://github.com/naresha-dev/devcore-ui/commit/5f54171a6d854a9ef92a00c366c83e8a98ce1c47))

### [0.2.56](https://github.com/naresha-dev/devcore-ui/compare/v0.2.55...v0.2.56) (2026-07-26)


### Bug Fixes

* **styles:** support css modules and subpath styles export ([37b9c7d](https://github.com/naresha-dev/devcore-ui/commit/37b9c7d76dc74c06cf4132af60ab0ddf4c75375e))

### [0.2.55](https://github.com/naresha-dev/devcore-ui/compare/v0.2.54...v0.2.55) (2026-07-26)


### Bug Fixes

* **build:** configure static sass plugin to emit dist/index.css ([f04b796](https://github.com/naresha-dev/devcore-ui/commit/f04b79619428c8b1d134efe0c47816b61b419d39))

### [0.2.54](https://github.com/naresha-dev/devcore-ui/compare/v0.2.53...v0.2.54) (2026-07-26)


### Bug Fixes

* **ci:** add loop guard and rollup binary fix for linux runners ([ecca58b](https://github.com/naresha-dev/devcore-ui/commit/ecca58b801dbb40a3aee2709708fcf051df8dad4))
* **deps:** add rollup linux binary to optionalDependencies ([759eb93](https://github.com/naresha-dev/devcore-ui/commit/759eb93159827d999ad79ab4aea6f2da6b90c85e))
* **styles:** bundle theme variables into main css output ([1c52cc1](https://github.com/naresha-dev/devcore-ui/commit/1c52cc19379976b42153cc836c17c509c5bc04e9))
* **styles:** bundle theme variables into main css output ([13e6412](https://github.com/naresha-dev/devcore-ui/commit/13e6412f1ba8de9eaa0462e98080effc816ecc9c))

### [0.2.53](https://github.com/naresha-dev/devcore-ui/compare/v0.2.52...v0.2.53) (2026-07-26)


### Bug Fixes

* **styles:** bundle theme variables into main css output ([00f5c0d](https://github.com/naresha-dev/devcore-ui/commit/00f5c0d719caef67c3448fa9e2b3a6efa39f357f))

### [0.2.52](https://github.com/naresha-dev/devcore-ui/compare/v0.2.51...v0.2.52) (2026-07-26)


### Bug Fixes

* **ci:** add guard clause to prevent infinite release loop ([23e542c](https://github.com/naresha-dev/devcore-ui/commit/23e542c41ab8fa73e2639948a589cfb0c38ef644))

### [0.2.51](https://github.com/naresha-dev/devcore-ui/compare/v0.2.50...v0.2.51) (2026-07-26)

### [0.2.50](https://github.com/naresha-dev/devcore-ui/compare/v0.2.49...v0.2.50) (2026-07-26)

### [0.2.49](https://github.com/naresha-dev/devcore-ui/compare/v0.2.48...v0.2.49) (2026-07-26)

### [0.2.48](https://github.com/naresha-dev/devcore-ui/compare/v0.2.47...v0.2.48) (2026-07-26)

### [0.2.47](https://github.com/naresha-dev/devcore-ui/compare/v0.2.46...v0.2.47) (2026-07-26)

### [0.2.46](https://github.com/naresha-dev/devcore-ui/compare/v0.2.45...v0.2.46) (2026-07-26)

### [0.2.45](https://github.com/naresha-dev/devcore-ui/compare/v0.2.44...v0.2.45) (2026-07-26)

### [0.2.44](https://github.com/naresha-dev/devcore-ui/compare/v0.2.43...v0.2.44) (2026-07-26)

### [0.2.43](https://github.com/naresha-dev/devcore-ui/compare/v0.2.42...v0.2.43) (2026-07-26)

### [0.2.42](https://github.com/naresha-dev/devcore-ui/compare/v0.2.41...v0.2.42) (2026-07-26)

### [0.2.41](https://github.com/naresha-dev/devcore-ui/compare/v0.2.40...v0.2.41) (2026-07-26)

### [0.2.40](https://github.com/naresha-dev/devcore-ui/compare/v0.2.39...v0.2.40) (2026-07-26)

### [0.2.39](https://github.com/naresha-dev/devcore-ui/compare/v0.2.38...v0.2.39) (2026-07-26)

### [0.2.38](https://github.com/naresha-dev/devcore-ui/compare/v0.2.37...v0.2.38) (2026-07-26)

### [0.2.37](https://github.com/naresha-dev/devcore-ui/compare/v0.2.36...v0.2.37) (2026-07-26)

### [0.2.36](https://github.com/naresha-dev/devcore-ui/compare/v0.2.35...v0.2.36) (2026-07-26)

### [0.2.35](https://github.com/naresha-dev/devcore-ui/compare/v0.2.34...v0.2.35) (2026-07-26)

### [0.2.34](https://github.com/naresha-dev/devcore-ui/compare/v0.2.33...v0.2.34) (2026-07-26)

### [0.2.33](https://github.com/naresha-dev/devcore-ui/compare/v0.2.32...v0.2.33) (2026-07-26)

### [0.2.32](https://github.com/naresha-dev/devcore-ui/compare/v0.2.31...v0.2.32) (2026-07-26)

### [0.2.31](https://github.com/naresha-dev/devcore-ui/compare/v0.2.30...v0.2.31) (2026-07-26)

### [0.2.30](https://github.com/naresha-dev/devcore-ui/compare/v0.2.29...v0.2.30) (2026-07-26)

### [0.2.29](https://github.com/naresha-dev/devcore-ui/compare/v0.2.28...v0.2.29) (2026-07-26)

### [0.2.28](https://github.com/naresha-dev/devcore-ui/compare/v0.2.27...v0.2.28) (2026-07-26)

### [0.2.27](https://github.com/naresha-dev/devcore-ui/compare/v0.2.26...v0.2.27) (2026-07-26)

### [0.2.26](https://github.com/naresha-dev/devcore-ui/compare/v0.2.25...v0.2.26) (2026-07-26)

### [0.2.25](https://github.com/naresha-dev/devcore-ui/compare/v0.2.24...v0.2.25) (2026-07-26)

### [0.2.24](https://github.com/naresha-dev/devcore-ui/compare/v0.2.23...v0.2.24) (2026-07-26)

### [0.2.23](https://github.com/naresha-dev/devcore-ui/compare/v0.2.22...v0.2.23) (2026-07-26)

### [0.2.22](https://github.com/naresha-dev/devcore-ui/compare/v0.2.21...v0.2.22) (2026-07-26)

### [0.2.21](https://github.com/naresha-dev/devcore-ui/compare/v0.2.20...v0.2.21) (2026-07-26)

### [0.2.20](https://github.com/naresha-dev/devcore-ui/compare/v0.2.19...v0.2.20) (2026-07-26)

### [0.2.19](https://github.com/naresha-dev/devcore-ui/compare/v0.2.18...v0.2.19) (2026-07-26)

### [0.2.18](https://github.com/naresha-dev/devcore-ui/compare/v0.2.17...v0.2.18) (2026-07-26)

### [0.2.17](https://github.com/naresha-dev/devcore-ui/compare/v0.2.16...v0.2.17) (2026-07-26)

### [0.2.16](https://github.com/naresha-dev/devcore-ui/compare/v0.2.15...v0.2.16) (2026-07-26)

### [0.2.15](https://github.com/naresha-dev/devcore-ui/compare/v0.2.14...v0.2.15) (2026-07-26)

### [0.2.14](https://github.com/naresha-dev/devcore-ui/compare/v0.2.13...v0.2.14) (2026-07-26)

### [0.2.13](https://github.com/naresha-dev/devcore-ui/compare/v0.2.12...v0.2.13) (2026-07-26)

### [0.2.12](https://github.com/naresha-dev/devcore-ui/compare/v0.2.11...v0.2.12) (2026-07-26)

### [0.2.11](https://github.com/naresha-dev/devcore-ui/compare/v0.2.10...v0.2.11) (2026-07-26)

### [0.2.10](https://github.com/naresha-dev/devcore-ui/compare/v0.2.9...v0.2.10) (2026-07-26)

### [0.2.9](https://github.com/naresha-dev/devcore-ui/compare/v0.2.8...v0.2.9) (2026-07-26)

### [0.2.8](https://github.com/naresha-dev/devcore-ui/compare/v0.2.7...v0.2.8) (2026-07-26)

### [0.2.7](https://github.com/naresha-dev/devcore-ui/compare/v0.2.6...v0.2.7) (2026-07-26)

### [0.2.6](https://github.com/naresha-dev/devcore-ui/compare/v0.2.5...v0.2.6) (2026-07-26)

### [0.2.5](https://github.com/naresha-dev/devcore-ui/compare/v0.2.2...v0.2.5) (2026-07-26)


### Bug Fixes

* **ci:** add --include=optional to npm install step ([48f807e](https://github.com/naresha-dev/devcore-ui/commit/48f807ebc3c790ed315120d6818cefd5be1f75e6))
* **ci:** ensure rollup linux binary is installed ([8a9a77f](https://github.com/naresha-dev/devcore-ui/commit/8a9a77fbd22ec97ea4f75722536c8f04aa97f68c))
* **ci:** force patch release bump ([98ee3c4](https://github.com/naresha-dev/devcore-ui/commit/98ee3c46e2ca5329c3b8d625e1e6754f0198a6dd))
* **ci:** restore release script after bypass config ([9b6b108](https://github.com/naresha-dev/devcore-ui/commit/9b6b1083ae80dc1e7d2f381721f5a67f13476e57))
* **ci:** target version 0.2.4 to bypass tag conflict ([5bafa95](https://github.com/naresha-dev/devcore-ui/commit/5bafa950691a88ebd0e2181e736d67b505938603))

### [0.2.2](https://github.com/naresha-dev/devcore-ui/compare/v0.1.17...v0.2.2) (2026-07-25)


### Features

* scss imports fixes ([1ea1710](https://github.com/naresha-dev/devcore-ui/commit/1ea1710f45ea7e89b2909480725664845c34583a))

### [0.2.1](https://github.com/naresha-dev/devcore-ui/compare/v0.1.17...v0.2.1) (2026-07-25)

### [0.1.17](https://github.com/naresha-dev/devcore-ui/compare/v0.1.16...v0.1.17) (2026-06-01)


### Bug Fixes

* resolve npm optional dependeI ([aa8cfe6](https://github.com/naresha-dev/devcore-ui/commit/aa8cfe688aacac4a338beab5108fb0faed7fd83e))
* resolve npm optional dependeI ([97af9b0](https://github.com/naresha-dev/devcore-ui/commit/97af9b0e69f4e28f0329489feb3b6eef52388ad0))
* resolve npm optional dependency bug in CI ([4fe1dde](https://github.com/naresha-dev/devcore-ui/commit/4fe1dde0a27f670cc0a50202167816b1f9fd2e7a))

### [0.1.16](https://github.com/naresha-dev/devcore-ui/compare/v0.1.15...v0.1.16) (2026-05-31)

### [0.1.15](https://github.com/naresha-dev/devcore-ui/compare/v0.1.14...v0.1.15) (2026-05-31)


### Bug Fixes

* resolve npm optional dependency bug in CI ([bdd3369](https://github.com/naresha-dev/devcore-ui/commit/bdd336943b00abd5afa32bba48f659018d13e5c7))

### [0.1.14](https://github.com/naresha-dev/devcore-ui/compare/v0.1.13...v0.1.14) (2026-05-31)


### Features

* added readme ([1e19e0f](https://github.com/naresha-dev/devcore-ui/commit/1e19e0f011cd33593dcbcb95ef322913b32349b8))

### [0.1.13](https://github.com/naresha-dev/devcore-ui/compare/v0.1.12...v0.1.13) (2026-05-31)


### Features

* added propely componets ([2e88b4f](https://github.com/naresha-dev/devcore-ui/commit/2e88b4f0498dfb894ec88c45595e5ea88ebc044e))

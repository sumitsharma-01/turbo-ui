# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.2.5](https://github.com/CSPL-CARS24/turbo-ui/compare/@cspl/vertical-stepper@0.2.4...@cspl/vertical-stepper@0.2.5) (2026-04-06)

**Note:** Version bump only for package @cspl/vertical-stepper

## [0.2.4](https://github.com/CSPL-CARS24/turbo-ui/compare/@cspl/vertical-stepper@0.2.3...@cspl/vertical-stepper@0.2.4) (2026-04-06)

**Note:** Version bump only for package @cspl/vertical-stepper

## [0.2.3](https://github.com/CSPL-CARS24/turbo-ui/compare/@cspl/vertical-stepper@0.2.2...@cspl/vertical-stepper@0.2.3) (2026-04-03)

**Note:** Version bump only for package @cspl/vertical-stepper

## [0.2.2](https://github.com/CSPL-CARS24/turbo-ui/compare/@cspl/vertical-stepper@0.2.1...@cspl/vertical-stepper@0.2.2) (2026-03-25)

**Note:** Version bump only for package @cspl/vertical-stepper

## [0.2.1](https://github.com/CSPL-CARS24/turbo-ui/compare/@cspl/vertical-stepper@0.2.0...@cspl/vertical-stepper@0.2.1) (2026-03-24)

**Note:** Version bump only for package @cspl/vertical-stepper

# 0.2.0 (2026-03-24)

### Bug Fixes

- change border width ([65839b2](https://github.com/CSPL-CARS24/turbo-ui/commit/65839b222ccfadfa59f0614fd91aec11dc27d4cc))
- fix testcases ([de1d712](https://github.com/CSPL-CARS24/turbo-ui/commit/de1d7126ab8cd4066b0442c9802022a51f0d1709))
- remove classname prop ([d78c8d8](https://github.com/CSPL-CARS24/turbo-ui/commit/d78c8d8a38c83f1db8878aa48bdf0debc3733393))
- remove headImage ([137c2a9](https://github.com/CSPL-CARS24/turbo-ui/commit/137c2a94b439064fc7c236ccf559985e232652d7))
- vertical stepper ficx ([f89ceb2](https://github.com/CSPL-CARS24/turbo-ui/commit/f89ceb2226b2b86094db9e2d1a8ef9a181eb1441))

### Features

- pull from car preview component ([a51be4a](https://github.com/CSPL-CARS24/turbo-ui/commit/a51be4a31a723be340f3dc5da4571ed60cbffff9))

# @cspl/vertical-stepper

## Unreleased

### Breaking Changes

- **BREAKING:** Removed `className` from `VerticalStepperProps` (root styling is fixed; wrap the component if you need extra classes).

- **BREAKING:** Removed `headImage`, `HeadImageConfig`, and `ImageLoader`. Use optional `headerContent` (`React.ReactNode`) for the header region instead.

## 0.1.0

### Minor Changes

- feat: initial vertical stepper component with completed, active, and pending step states

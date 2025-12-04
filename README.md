# Autonomize AI – QA / Sr. QA Engineer Assignment

## Overview

This repository contains my solution for the **Autonomize AI QA / Sr. QA Engineer assignment**.

**2 tracks implemented with 9 tests - 100% passing** ✅

---

## Quick Start

```bash
# Install dependencies
npm install

# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/agent-integration.spec.ts

# View HTML report
npx playwright show-report
```

---

## Project Structure

```
.
├── tests/                          # TEST FILES (2 focused files)
│   ├── agent-integration.spec.ts   # Agent Integration (5 tests)
│   └── model-integration.spec.ts   # Model Integration (4 tests)
│
├── testData/                       # TEST DATA
│   └── patientFactory.ts           # Data generator
│
├── utilities/                      # VALIDATORS (2 focused files)
│   ├── schemaValidator.ts          # Agent Integration validation
│   └── modelValidator.ts           # Model Integration validation
│
├── package.json
├── playwright.config.ts
└── README.md
```

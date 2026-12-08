# Procurement Approval Logic Simulator

A command-line application built with JavaScript and Node.js that evaluates procurement purchase requests against a predefined approval threshold.

## Project Overview

The Procurement Approval Logic Simulator collects purchase information, validates the submitted inputs, evaluates the approval requirement, and displays a formatted purchase summary.

The project demonstrates fundamental software engineering concepts, including input handling, validation, conditional logic, functions, error handling, and application execution.

## Technology Stack

- JavaScript
- Node.js
- Node.js built-in `readline/promises` module
- Git and GitHub

## Business Rules

| Purchase Amount | Approval Requirement |
|---|---|
| ₹0 or below | Invalid request |
| Greater than ₹0 and up to ₹10,000 | Approval not required |
| Greater than ₹10,000 | Managerial approval required |

## Application Workflow

1. Collect employee name.
2. Collect purchase description.
3. Collect purchase amount.
4. Validate all submitted information.
5. Evaluate the approval requirement.
6. Display the purchase summary and decision.

## Input Validation

The application rejects:

- Empty employee names.
- Empty purchase descriptions.
- Non-numeric purchase amounts.
- Zero and negative purchase amounts.
- Malformed numeric inputs.

Positive integer and decimal amounts are supported.

## Project Structure

```text
procurement-approval-simulator/
│
├── index.js
├── README.md
├── .gitignore
└── package-lock.json
```

## Getting Started

### Prerequisites

- Node.js installed on your system.
- Git installed on your system.

### Run the application

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd procurement-approval-simulator
```

Execute the application:

```bash
node index.js
```

## Scope and Limitations

This project implements procurement approval requirement evaluation only.

It does not include:

- Employee authentication or authorization.
- Actual managerial approval or rejection.
- Database integration.
- Purchase order generation.
- Vendor management.
- Payment processing.
- API or graphical user interface.

## Project Status

Implementation and verification are being completed as part of a foundational software engineering mini-project.

## License

This project is available for educational and portfolio purposes.
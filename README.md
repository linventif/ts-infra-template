# Linventif Modern TS Infrastructure Boilerplate

## Description

This is my loving architecture for building modern and Scalable TypeScript applications. It is designed to be flexible and adaptable to various project requirements.

## Getting Started

### Prerequisites

Install [Bun](https://bun.sh/) as the runtime environment. Bun is a fast all-in-one JavaScript runtime.

```bash
sudo apt update
sudo apt install -y curl git
curl -fsSL https://bun.sh/install | bash
export PATH="$HOME/.bun/bin:$PATH"
```

### Installation

```bash
git clone git@github.com:linventif/ts-infra-template.git
rm -rf .git
bun install
```

## Key Technologies

### Frontend

-   **SolidJS**: A declarative JavaScript library for building user interfaces.
-   **Vite**: A next-generation frontend tooling that provides a faster and leaner development experience for modern web projects.
-   **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.
-   **FlyOnUI**: A component library for building user interfaces with SolidJS.
-   **DaisyUI**: A plugin for Tailwind CSS that provides a set of pre-designed components.

-   **TypeScript**: A strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.
-   **Node.js**: A JavaScript runtime built on Chrome's V8 JavaScript engine
-   **ESLint**: A tool for identifying and reporting on patterns found in ECMAScript/JavaScript code.
-   **Prettier**: An opinionated code formatter.

### Test

-   **Jest**: A delightful JavaScript Testing Framework with a focus on simplicity.

### Documentation

-   **Docusaurus**: A modern documentation website generator.

### Linting and Formatting

-   **Husky**: A tool for managing Git hooks.

### Scaling and Deployment

-   **Docker**: A platform for developing, shipping, and running applications in containers.
-   **GitHub Actions**: Automate, customize, and execute your software development workflows right in your repository with GitHub Actions.
-   **Kubernetes**: An open-source system for automating deployment, scaling, and management of containerized applications.
-   **Helm**: The package manager for Kubernetes.
-   **Terraform**: An open-source infrastructure as code software tool.
-   **Ansible**: An open-source software provisioning, configuration management, and application-deployment tool.

## Project Structure

The project is organized into several key directories:

-   `apps/`: Contains the main application code, should be a simple runable dockerized image, (docs, dashboard, api, etc).
-   `packages/
-   `packages/locales/`: Contains localization files for different languages.
-   `packages/infra/`: Contains infrastructure as code (IaC) configurations and scripts.
-   `packages/utils/`: Contains utility functions and helpers.
-   `packages/schemas/`: Contains data validation schemas using Zod.
-   `packages/config/`: Contains configuration files and settings.

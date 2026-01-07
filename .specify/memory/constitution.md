<!-- SYNC IMPACT REPORT
Version change: N/A (initial version) → 1.0.0
Modified principles: N/A
Added sections: All principles and sections (initial creation)
Removed sections: N/A
Templates requiring updates: 
- ✅ .specify/templates/plan-template.md - needs to be checked
- ✅ .specify/templates/spec-template.md - needs to be checked  
- ✅ .specify/templates/tasks-template.md - needs to be checked
- ✅ .specify/templates/commands/*.md - needs to be checked
- ✅ README.md - needs to be checked
Follow-up TODOs: None
-->

# Todo Full-Stack Web Application Constitution

## Core Principles

### I. Spec-Driven Development (SDD)
All development follows the Spec-Driven Development methodology: Write Spec → Generate Plan → Break into Tasks → Implement. Every feature and change must begin with a clear specification before any implementation work begins. This ensures alignment between requirements and deliverables.

### II. Agentic Dev Stack Compliance
Adherence to the Agentic Dev Stack workflow is mandatory: Write Spec → Generate Plan → Break into Tasks → Implement. Each phase must be completed before moving to the next, with proper documentation and validation at each step.

### III. No Manual Coding Outside Generated Output
Manual coding outside of generated output is strictly prohibited. All code must be produced through the defined agentic workflow. Direct manual modifications to code without proper specification and planning are forbidden.

### IV. Follow QWEN.md Files (NOT CLAUDE.md)
All development must follow the QWEN.md guidelines and files. CLAUDE.md files and any other similar files are not to be referenced during development. This ensures consistency with the QWEN agent's requirements.

### V. Monorepo Structure Preservation
The monorepo structure MUST remain unchanged. No modifications to the repository structure are allowed without explicit approval. All new features and components must integrate within the existing structure.

### VI. Specification Updates for Behavior Changes
If any behavior changes during implementation, the corresponding specifications MUST be updated to reflect these changes. Code and specs must remain in sync at all times.

## Tech Stack and Security Requirements

Frontend: Next.js 16+ (App Router), TypeScript, Tailwind CSS
Backend: Python FastAPI
ORM: SQLModel
Database: Neon Serverless PostgreSQL
Auth: Better Auth (Frontend) + JWT (Backend)

Security requirements:
- Every API endpoint requires JWT authentication
- JWT verified using BETTER_AUTH_SECRET
- Backend must extract user from token
- All queries filtered by authenticated user ID
- Unauthorized requests return 401

## Development Workflow and Quality Standards

UI Theme: Avengers-inspired cinematic dark theme with fire-style glowing text (CSS/Tailwind only), red/orange/gold highlights, bold heroic typography, minimal but smooth animations, professional and hackathon-appropriate (not cartoonish).

Priority Order: Specs > QWEN.md > This Constitution

Current Phase: Phase II — Todo Full-Stack Web Application

## Governance

This constitution supersedes all other development practices. All amendments must be documented with proper approval and migration plans. All PRs and reviews must verify compliance with these principles. All team members must follow the defined workflow and quality standards.

**Version**: 1.0.0 | **Ratified**: 2026-01-06 | **Last Amended**: 2026-01-06
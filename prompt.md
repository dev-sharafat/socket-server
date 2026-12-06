Act as a Senior Software Architect and Technical Documentation Engineer.

Analyze my entire existing project, including source code, folder structure, package.json, environment configuration, Prisma schema, API routes, controllers, services, middlewares, Socket.IO events, tests, Swagger documentation, and existing project documentation.

Your task is to create a comprehensive, professional `README.md` in the project root.

### README Must Include:

1. **Project Overview:** Purpose, features, technology stack, and architecture.
2. **System Architecture:** Complete application workflow with Mermaid diagrams.
3. **Project Structure:** Actual folder and file structure with explanations.
4. **Installation & Setup:** Prerequisites, dependencies, environment variables, database setup, and run commands.
5. **Database Documentation:** Prisma models, enums, relationships, constraints, and ER diagram.
6. **Authentication & Authorization:** JWT, bcrypt, REST middleware, Socket.IO authentication, and role permissions.
7. **Module Documentation:** Responsibilities and workflows of every existing module.
8. **REST API Documentation:** All actual endpoints, methods, payloads, authentication, permissions, and responses.
9. **Socket.IO Documentation:** All events, payloads, directions, rooms, broadcasting, and connection lifecycle.
10. **Business Logic:** Group management, messaging, member management, typing indicators, and online presence.
11. **Validation & Error Handling:** Zod, Prisma errors, global error handling, and HTTP status codes.
12. **Testing:** Test commands, existing coverage, and missing tests.
13. **Security Guidelines:** Existing security mechanisms, vulnerabilities, and recommended improvements.
14. **Development Guidelines:** Coding conventions, architecture rules, and implementation standards.
15. **AI Agent Instructions:** Strict rules explaining what future agents must do and must NOT do when modifying this project.
16. **Project Status:** Completed, pending, partially implemented, unverified features, and known bugs.
17. **Development Roadmap:** Prioritized future improvements.
18. **Troubleshooting:** Common installation, database, authentication, Socket.IO, and deployment issues.

### Strict AI Agent Rules:

- Follow the existing architecture and coding conventions.
- Inspect existing code before making changes.
- Never unnecessarily modify existing functionality.
- Never change API contracts or database schemas without approval.
- Never introduce unnecessary dependencies.
- Never duplicate existing logic.
- Always maintain authentication, authorization, validation, and security.
- Always write tests for new features.
- Keep API and Swagger documentation synchronized.
- Never expose secrets or credentials.
- Ask before making major architectural changes.

### Important Restrictions:

- Inspect the actual implementation; never assume a feature works just because code exists.
- Do not invent endpoints, fields, environment variables, or functionality.
- Clearly distinguish implemented, tested, untested, pending, and broken features.
- Use existing project documentation and audit reports as references.
- Document known issues without automatically fixing them.

### Execution Rules:

This is a documentation-only task.

You are allowed to inspect the entire repository and create/update ONLY the root `README.md`.

DO NOT modify source code, database schemas, package.json, environment files, dependencies, or any other existing files.

### Final Verification:

Verify all documented paths, commands, environment variables, API endpoints, Socket.IO events, database models, and Mermaid diagrams against the actual project.

**Final Goal:**

Create a complete, accurate, maintainable `README.md` that works as the project's primary technical documentation and development rulebook for both human developers and future AI coding agents.

After completion, summarize what you documented, what you inspected, and any remaining issues. Confirm that no files other than README.md were modified.
# Arc42 Documentation Examples

Practical examples showing how to use the arc42 MCP tools in real scenarios.

---

## Example 1: Starting a New Project

**User:** "Help me create architecture documentation for my e-commerce platform"

**Steps:**

1. Look at the current state:
   ```
   arc42-status {}
   ```
2. No workspace exists: agree on language and format, then create it:
   ```
   arc42-init { projectName: "E-Commerce Platform", language: "EN", format: "asciidoc" }
   ```
3. Get structure and guidance for Section 1:
   ```
   generate-template { section: "01_introduction_and_goals" }
   ```
4. Look at the places in `practicalGuidance.whereToLook`: README, routes, issues, and changelog show the purpose and the use cases
5. **Ask the user** about quality goals and stakeholders, because the code does not show them. Do not assume
6. Answer the questions in `practicalGuidance.selfCheck`, then write the content:
   ```
   update-section { section: "01_introduction_and_goals", content: "..." }
   ```
   The response shows the new state of the section and what is still open
7. Check the section:
   ```
   arc42-check { sections: ["01_introduction_and_goals"] }
   ```
8. Continue with the section that `nextSteps` names: Section 3 (Context), then Section 4 (Strategy), etc. Before that, read the sections it asks you to compare with, and correct what does not match

---

## Example 2: Documenting a Deployment View

**User:** "Document our deployment architecture — we use AWS with ECS and RDS"

**Steps:**

1. Generate the template to see the expected structure:
   ```
   generate-template { section: "07_deployment_view" }
   ```
2. Ask the user clarifying questions (e.g., environments, scaling strategy, networking)
3. Create content with infrastructure details and a Mermaid deployment diagram:

   **AsciiDoc content:**
   ```asciidoc
   == Deployment View

   === Infrastructure Level 1

   The system is deployed on AWS using containerized services.

   [plantuml]
   ----
   node "AWS Cloud" {
     node "VPC" {
       node "ECS Cluster" {
         artifact "API Service" as api
         artifact "Worker Service" as worker
       }
       database "RDS PostgreSQL" as db
       node "ElastiCache" as cache
     }
     node "CloudFront" as cdn
     artifact "S3 Static Assets" as s3
   }

   cdn --> s3
   cdn --> api
   api --> db
   api --> cache
   worker --> db
   ----

   === Environments

   [cols="1,2,2"]
   |===
   | Environment | Purpose | Scaling

   | Development | Feature testing | 1 ECS task, db.t3.micro
   | Staging | Pre-production validation | 2 ECS tasks, db.t3.small
   | Production | Live traffic | Auto-scaling 2–10 tasks, db.r5.large Multi-AZ
   |===
   ```

4. Write the content:
   ```
   update-section { section: "07_deployment_view", content: "..." }
   ```

---

## Example 3: Adding Architecture Decision Records

**User:** "Document why we chose PostgreSQL over MongoDB"

**Steps:**

1. Find out why. The code shows the choice, not the reasons: ask the user what the alternatives were and what spoke against them
2. Record the decision:
   ```
   add-decision {
     title: "Use PostgreSQL as Primary Database",
     context: "Orders, products, and customers have strong relationships. Reports need complex queries, and payments need transactions.",
     decision: "We use PostgreSQL as the primary database.",
     positiveConsequences: ["ACID transactions for payments", "Joins for reports"],
     negativeConsequences: ["Schema changes need migrations"],
     alternatives: [{ name: "MongoDB", reason: "transactions across documents would need extra work" }],
     status: "accepted"
   }
   ```
3. The server assigns the next number and adds the ADR behind the last one, with headings in the language and format of the workspace

---

## Example 4: Documenting Cross-cutting Concepts

**User:** "Document our security and error handling approach"

**Steps:**

1. Generate the template for guidance:
   ```
   generate-template { section: "08_concepts" }
   ```
2. Ask the user about their specific security mechanisms and error handling strategy
3. Write structured content covering the relevant cross-cutting concerns:
   ```
   update-section { section: "08_concepts", content: "..." }
   ```

**Typical subsections for Section 8:**
- Security (authentication, authorization, input validation, encryption)
- Error handling (error codes, retry strategies, circuit breakers)
- Persistence (ORM strategy, caching, data migration)
- Logging and monitoring (log levels, structured logging, observability)
- Internationalization (i18n approach)
- Testability (testing strategy, test data management)

---

## Example 5: Multi-Language Documentation

**User:** "Create architecture docs in German"

**Steps:**

1. Initialize with German language:
   ```
   arc42-init { projectName: "Mein Projekt", language: "DE", format: "asciidoc" }
   ```
2. Templates and guidance follow the workspace, so `generate-template` returns German text without a `language` parameter. Only `practicalGuidance` is in English
3. Write the content in German

---

## Example 6: Reviewing and Updating Existing Documentation

**User:** "What's the current state of our architecture docs?"

**Steps:**

1. Check overall status:
   ```
   arc42-status {}
   ```
   It returns the state of each section: `missing`, `empty`, `template`, `in-progress`, or `written`.

2. Find gaps and contradictions:
   ```
   arc42-check {}
   ```
   It reports, for example, open placeholders, quality goals that Section 4 or 10 does not mention, external partners that Section 5 does not mention, incomplete ADRs, and broken links.

3. Read the sections, and answer the `questions` of the check with the code, for example whether every top-level folder belongs to a building block. The check cannot tell whether statements are true
4. Fix single passages:
   ```
   edit-section {
     section: "04_solution_strategy",
     edits: [{ oldText: "Sessions are stored in Redis.", newText: "Sessions are stored in Valkey." }]
   }
   ```

---

## Example 7: Re-initializing an Existing Workspace

**User:** "I want to start over with Markdown instead of AsciiDoc"

**Steps:**

1. Re-initialize with the `force` flag:
   ```
   arc42-init {
     projectName: "My Project",
     format: "markdown",
     force: true
   }
   ```

**Note:** All sections are empty afterwards. The previous files move to `.backup/` in the documentation folder, and the response names the folder. Confirm with the user first. To change only the format, convert the previous sections and write them with `update-section`.

---

## Example 8: Working with Multiple Projects

**User:** "I need to document both the frontend and backend separately"

**Steps:**

1. Initialize the backend documentation:
   ```
   arc42-init {
     projectName: "Backend API",
     targetFolder: "/path/to/backend"
   }
   ```

2. Initialize the frontend documentation:
   ```
   arc42-init {
     projectName: "Frontend SPA",
     targetFolder: "/path/to/frontend"
   }
   ```

3. Use `targetFolder` on all subsequent tool calls to work with the correct project:
   ```
   arc42-status { targetFolder: "/path/to/backend" }
   update-section { section: "01_introduction_and_goals", content: "...", targetFolder: "/path/to/backend" }
   ```

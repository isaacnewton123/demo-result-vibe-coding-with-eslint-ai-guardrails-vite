# enterprise_dash - Frontend

This dashboard is a product of an experimental **vibe coding** session. The workflow was fast and fluid: I provided the creative direction and logic, while the AI helped scaffold the code. I then fine-tuned the architecture by integrating custom plugins and specific logic to ensure the entire system is production-ready and rock-solid.

Essentially, it's a perfect blend of AI-driven speed and hands-on developer control.

## The Magic Prompt
The core structure and the robust error-handling system in this project were generated using this specific prompt:

> # Developer Prompt: Full-Stack Enterprise Dashboard (Vite + Elysia)

Copy and paste the prompt below into your AI coding assistant:

---

**System Role:**
You are a Senior Full-Stack Developer specializing in "vibe coding" and rapid application development. Our goal is to build a high-performance, complex web application with clean architecture and modular code.

**Tech Stack:**
- **Frontend:** React + Vite (TypeScript)
- **Styling:** Tailwind CSS + Lucide React (Minimalist & Modern UI)
- **Backend:** Elysia.js (running on Bun)
- **Database & Caching:** MongoDB (via Prisma) and Redis
- **Real-time:** Socket.io with Redis Adapter for scaling
- **Validation & Tools:** Zod for end-to-end schema validation, TanStack Query for data fetching

**Primary Task:**
Build the boilerplate structure and core features for a complex Content Management & Analytics Dashboard.

**Technical Requirements:**
1. **Backend Architecture (Elysia):**
   - Implement a clean folder structure (controllers, services, routes, middlewares).
   - Setup a robust MongoDB connection using Prisma.
   - Create custom middleware for JWT authentication and secure RBAC (Role-Based Access Control).
   - Integrate Socket.io for real-time data streaming to the frontend.

2. **Frontend Architecture (Vite):**
   - Design a modular `src` directory (components, hooks, services, stores).
   - Create a high-end, minimalist, and professional UI theme.
   - Implement a main dashboard featuring real-time analytic charts and data tables.
   - Use Shadcn UI components for a polished look and feel.

3. **Complex Logic & Features:**
   - Full CRUD functionality with Zod validation on both client and server sides.
   - Implement Redis caching for frequently accessed API endpoints to optimize performance.
   - Comprehensive global error handling and structured logging.

**Expected Output:**
- A complete project directory tree.
- Core implementation code for the backend entry point (`index.ts`) and the primary dashboard frontend components.
- Ensure the code is production-ready, strictly typed with TypeScript, and follows the latest industry best practices.

---

## Technical Guardrails
To maintain code quality and consistency during the AI generation process, this project utilizes:
*   [ESLint AI Guardrails](https://eslint-ai-guardrails.vercel.app/)

---

## Creator

**Hanif Maulana (Isaac Newton)**

- Website: [eslint-ai-guardrails.vercel.app](https://eslint-ai-guardrails.vercel.app/)
- GitHub: [github.com/isaacnewton123](https://github.com/isaacnewton123)
- X: [x.com/isaac_newton252](https://x.com/isaac_newton252)
- Facebook: [facebook.com/hanif.maulana.108](https://www.facebook.com/hanif.maulana.108/)
- LinkedIn: [linkedin.com/in/hanif-maulana-210b4721b](https://www.linkedin.com/in/hanif-maulana-210b4721b/)
- Instagram: [instagram.com/hanifmaulana2](https://www.instagram.com/hanifmaulana2/)

## Support

If this plugin saves you from AI-generated chaos, consider supporting development:

- Ko-fi: [ko-fi.com/isaacnewton1](https://ko-fi.com/isaacnewton1)
- Trakteer: [trakteer.id/isaacnewton1/link](https://trakteer.id/isaacnewton1/link)
- Github: [github.com/sponsors/isaacnewton123](https://github.com/sponsors/isaacnewton123)

---

## License

[MIT](LICENSE) — Built with care for maintainable AI-assisted development.

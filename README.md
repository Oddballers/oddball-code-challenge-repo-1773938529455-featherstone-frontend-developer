# oddball-code-challenge-repo-1773938529455-featherstone-frontend-developer

# Frontend Developer Coding Challenge

## Problem Description
Danielle, this coding challenge is for a **Frontend Developer** position and is designed at a **senior level** while still being completable in **90 minutes**. Your task is to build a small React frontend from a blank UI that consumes a provided Node/Express backend with sample data.

The exercise is tailored toward a frontend-focused engineer who can quickly establish a clean application structure, integrate with APIs, manage UI state, and deliver a polished CRUD experience. The backend is intentionally lightweight so the emphasis remains on frontend implementation, API consumption, and thoughtful user experience. As a bonus, you may implement simple authentication handling in the UI using the provided auth endpoint.

You are given starter files for a working backend and project configuration. Your responsibility is to:
- run the backend,
- create the frontend application,
- consume the API,
- implement a basic CRUD interface,
- and demonstrate strong frontend engineering judgment.

## Requirements
Build a React-based frontend that works with the provided backend API.

### Core Requirements
1. Create a frontend application that displays a list of items from the backend.
2. Implement the following CRUD flows:
   - **Read**: fetch and display all items
   - **Create**: add a new item
   - **Update**: edit an existing item
   - **Delete**: remove an item
3. Show loading and error states for API requests.
4. Provide a clean, usable UI with clear interactions.
5. Keep the code organized and maintainable.

### Bonus
- Implement simple authentication in the frontend using the provided `/auth/login` endpoint.
- If you implement auth, store the returned token locally and send it in the `Authorization` header for create, update, and delete requests.
- Add thoughtful UX improvements such as optimistic updates, inline validation, search/filtering, or component decomposition.

## Technical Specifications
### Timebox
- Target completion time: **90 minutes**

### Frontend Expectations
- Use **React** for the frontend.
- You may use JavaScript or TypeScript.
- You may use a lightweight styling approach of your choice (CSS, CSS modules, or a UI library).
- You may use Vite, Create React App, or another minimal React setup.

### Backend
A working Express backend is included in the starter files. It exposes sample data and CRUD endpoints.

### Starter Files Included
Use these provided files as your starting point:
- `package.json`
- `server/index.js`
- `server/data.js`
- `README-backend.md`

### API Endpoints
Base URL: `http://localhost:4000`

#### Health
- `GET /health`

#### Items
- `GET /api/items` — fetch all items
- `POST /api/items` — create a new item
- `PUT /api/items/:id` — update an item
- `DELETE /api/items/:id` — delete an item

#### Authentication (Bonus)
- `POST /auth/login`
  - Request body:
    ```json
    {
      "email": "danielle@example.com",
      "password": "password123"
    }
    ```
  - Response:
    ```json
    {
      "token": "frontend-demo-token",
      "user": {
        "name": "Danielle Candidate",
        "email": "danielle@example.com"
      }
    }
    ```

### Data Shape
Each item has the following structure:

```json
{
  "id": 1,
  "title": "Refactor dashboard widgets",
  "status": "todo",
  "priority": "high",
  "assignee": "Danielle",
  "dueDate": "2026-04-01"
}
```

### Notes
- The backend stores data in memory for simplicity.
- Authentication is optional and intended as a bonus.
- Do **not** add AWS, Terraform, or Azure-related functionality.
- Focus on front-end technologies only.

## Evaluation Criteria
Your submission will be evaluated on:

1. **Frontend implementation quality**
   - Clear React structure
   - Reusable components where appropriate
   - Maintainable state management

2. **API integration**
   - Correct use of CRUD endpoints
   - Proper handling of loading, success, and error states

3. **User experience**
   - Clear, intuitive interactions
   - Good form handling and feedback
   - Sensible layout and readability

4. **Code quality**
   - Readability
   - Naming and organization
   - Reasonable separation of concerns

5. **Senior-level judgment**
   - Practical tradeoff decisions within the timebox
   - Clean handling of edge cases
   - Thoughtful prioritization of core functionality

6. **Bonus considerations**
   - Authentication flow
   - Validation
   - Search, filtering, or sorting
   - Polished UI details

## Submission Instructions
Please submit:
1. Your frontend source code
2. Any added configuration files needed to run the frontend
3. A short `README` with:
   - setup instructions
   - how to run the frontend and backend
   - any tradeoffs or assumptions
   - what you would improve with more time

### How to Run the Provided Backend
1. Install dependencies:
   - `npm install`
2. Start the backend:
   - `npm run server`
3. Confirm it is running at:
   - `http://localhost:4000/health`

### What We Expect You to Build
A blank frontend application that consumes the backend and delivers a basic CRUD experience suitable for a Frontend Developer interview exercise.

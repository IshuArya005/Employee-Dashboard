# Employee App Mini Project

This project is a simple employee management mini project with:
- Login page
- Signup page
- Home page for managing employees
- Postman collection for API testing

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   node server.js
   ```

3. Open the app:

   ```
   http://localhost:3000
   ```

## Pages

- `index.html` - landing page with links to Login and Signup
- `login.html` - login page
- `signup.html` - registration page
- `home.html` - employee dashboard page

## API Endpoints

- `POST /auth/signup`
- `POST /auth/login`
- `GET /emp`
- `POST /emp`
- `PUT /emp/:id`
- `DELETE /emp/:id`

## Postman

Import `postman-employee-app.json` into Postman to test the app API.

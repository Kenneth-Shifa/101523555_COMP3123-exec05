# Express.js Basics with Routing

#### Section A: Practical Coding Tasks

**1. Creating an Express.js Route for Home Page**

- Write a route in Express.js that serves a `home.html` file. Create a new HTML file called `home.html` that contains an `<h1>` tag with the message "Welcome to ExpressJs Tutorial". Ensure that the home page is served to the client when the `/home` route is accessed.

**2. Serving JSON Data from a User File**

- Modify the route `/profile` to return all details from a `user.json` file in JSON format. The file should be sent as a response when a client makes a request to the `/profile` route.

**3. Implementing User Authentication**

- Modify the `/login` route to accept `username` and `password` as JSON body parameters.
- Read user data from `user.json` file.
- If the `username` and `password` are valid, return the following response:

    ```json
    {
        "status": true,
        "message": "User Is valid"
    }
    ```

- If the `username` is invalid, return:

    ```json
    {
        "status": false,
        "message": "User Name is invalid"
    }
    ```

- If the `password` is invalid, return:

    ```json
    {
        "status": false,
        "message": "Password is invalid"
    }
    ```

**4. Creating a Logout Route**

- Modify the `/logout` route to accept a `username` as a parameter.
- Return a message in HTML format that displays `<b>{username} successfully logged out.<b>` when a user accesses the `/logout` route.

**5. Add error handling middleware to handle below error**

- Return 500 page with message "Server Error"
```
app.use((err,req,res,next) => {
  res.send('This is error router');
});
```
---

#### Section B: Short Answer Questions

**6. Explain the Purpose of `express.Router()` in the Code Above.**

- Why is `express.Router()` used in Express.js applications, and how does it benefit the code structure?

**7. Error Handling in Express.js**

- How would you implement error handling in the Express routes to ensure that any issues (such as file not found or server errors) are appropriately handled? Provide an example.

---

#### Section C: Bonus

**7. Dynamic Port Binding in Express.js**

- Explain how the `app.listen(process.env.port || 8081)` line works and why it's useful in production environments.

---
# Submission Guideline
 Process of creating a ZIP file, GitHub repository, and gathering screenshots as per your instructions. Here’s the step-by-step guide to complete the exercise:

### Step 1: Complete the Exercise

1. **Understand the Node/Express/Routes Project:**
   - Open the provided exercise project.
   - Go through the source code and ensure all comments and instructions are followed carefully.

2. **Fix Any Errors:**
   - Run the project locally and test it using Postman (or another tool).
   - If you encounter any errors, review the error messages and adjust the code accordingly. Ensure the API routes and responses are working properly.

3. **Capture Screenshots:**
   - After testing in Postman, take screenshots of the output and any errors you encounter.
   - Save these screenshots for submission later.

### Step 2: Create ZIP File

1. **Prepare the Project Files:**
   - Make sure your project is structured properly, with all necessary files like `package.json`, route files, controllers, etc.
   - If there are any `node_modules`, remove them to keep the ZIP file smaller.

2. **Zip the Project:**
   - On Windows: Right-click on your project folder, select "Send to" > "Compressed (zipped) folder".
   - On Mac: Right-click the project folder and choose "Compress".
   - Rename the ZIP file to `StudentID_COMP3123-exec05.zip` (replace `StudentID` with your actual student ID).

### Step 3: Create GitHub Repository

1. **Sign in to GitHub:**
   - Go to [GitHub](https://github.com) and log in to your account.

2. **Create a New Repository:**
   - Click on the `+` icon in the top right corner and select "New repository".
   - Name the repository `StudentID_COMP3123-exec05` (replace `StudentID` with your actual student ID).
   - Choose to initialize it with a `README.md` (optional) and set visibility (public or private).

3. **Push Your Code to GitHub:**
   - If you haven’t done so already, open your terminal and navigate to your project folder.
   - Initialize a git repository using the following commands:

     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     ```

   - Link the GitHub repository:

     ```bash
     git remote add origin https://github.com/yourusername/StudentID_COMP3123-exec05.git
     git branch -M main
     git push -u origin main
     ```

### Step 4: Upload Screenshots

1. **Upload Screenshots to the Repository:**
   - You can upload your screenshots directly into the GitHub repository by dragging and dropping them into the main directory (or any folder structure you like).

2. **Include Postman Screenshots:**
   - Make sure to include the screenshots of Postman responses in your GitHub repository as part of the submission.

### Step 5: Submission

1. **Submit the GitHub Link:**
   - Copy the URL of your GitHub repository (e.g., `https://github.com/yourusername/StudentID_COMP3123-exec05`).
   - Share this URL according to your course submission guidelines (via email or SLACK).

2. **Include ZIP File if Needed:**
   - Attach the ZIP file (`StudentID_COMP3123-exec05.zip`) along with your submission, if required.

Let me know if you need any further help!

---

## ANSWERS TO THEORETICAL QUESTIONS

### **Question 6: Explain the Purpose of `express.Router()` in the Code Above**

**Answer:**

`express.Router()` is a middleware and routing system in Express.js that allows you to create modular, mountable route handlers. Here's why it's beneficial:

#### **Purpose:**
- **Modular Organization**: Allows you to separate routes into different files and modules
- **Code Reusability**: Routes can be reused across different parts of the application
- **Better Structure**: Keeps your main app.js file clean and organized
- **Middleware Isolation**: Each router can have its own middleware stack

#### **Benefits:**
1. **Separation of Concerns**: Different route groups (users, products, admin) can be in separate files
2. **Maintainability**: Easier to find and modify specific route groups
3. **Team Collaboration**: Multiple developers can work on different route modules
4. **Testing**: Individual route modules can be tested independently

#### **Example from our code:**
```javascript
// routes/users.js
const express = require('express');
const routerUser = express.Router();

routerUser.get('/profile', (req, res) => {
  // profile logic
});

routerUser.post('/login', (req, res) => {
  // login logic
});

module.exports = routerUser;
```

```javascript
// index.js
const userRouter = require('./routes/users');
app.use('/api/v1/user', userRouter);
```

This creates a clean separation where all user-related routes are in one module and mounted at `/api/v1/user`.

---

### **Question 7: Error Handling in Express.js**

**Answer:**

Error handling in Express.js is crucial for managing unexpected issues gracefully. Here's how to implement comprehensive error handling:

#### **Types of Error Handling:**

1. **Synchronous Errors**: Caught automatically by Express
2. **Asynchronous Errors**: Must be passed to `next()` function
3. **Custom Errors**: Application-specific error handling

#### **Implementation Strategy:**

```javascript
// 1. Route-level error handling
app.get('/profile', (req, res, next) => {
  fs.readFile('user.json', 'utf8', (err, data) => {
    if (err) {
      return next(err); // Pass error to error middleware
    }
    try {
      const user = JSON.parse(data);
      res.json(user);
    } catch (parseError) {
      next(parseError); // Pass parsing error to error middleware
    }
  });
});

// 2. Global error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  // Different error types
  if (err.code === 'ENOENT') {
    return res.status(404).json({ error: 'File not found' });
  }
  
  if (err instanceof SyntaxError) {
    return res.status(400).json({ error: 'Invalid JSON format' });
  }
  
  // Default server error
  res.status(500).json({ error: 'Internal Server Error' });
});

// 3. 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});
```

#### **Best Practices:**
- Always use `next(err)` in async operations
- Log errors for debugging
- Return appropriate HTTP status codes
- Provide user-friendly error messages
- Handle different error types appropriately

---

### **Question 8: Dynamic Port Binding in Express.js**

**Answer:**

The line `app.listen(process.env.PORT || 8081)` implements dynamic port binding, which is essential for production deployments.

#### **How it works:**
```javascript
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

#### **Explanation:**
1. **`process.env.PORT`**: Reads the PORT environment variable
2. **`|| 8081`**: Uses 8081 as fallback if PORT is not set
3. **Dynamic Assignment**: Server runs on different ports based on environment

#### **Why it's useful in production:**

1. **Cloud Platform Compatibility**: 
   - Heroku, AWS, Azure automatically set `PORT` environment variable
   - Platform assigns available port dynamically
   - No code changes needed for deployment

2. **Environment Flexibility**:
   - Development: Uses port 8081
   - Production: Uses platform-assigned port
   - Testing: Can use different ports

3. **Deployment Benefits**:
   - No hardcoded ports in code
   - Works across different hosting platforms
   - Supports multiple instances on same server

#### **Example Scenarios:**
```bash
# Development
node index.js  # Uses port 8081

# Production (Heroku)
PORT=3000 node index.js  # Uses port 3000

# Production (AWS/Cloud)
# Platform automatically sets PORT=8080
```

#### **Best Practices:**
- Always use environment variables for configuration
- Provide sensible defaults
- Document required environment variables
- Use different ports for different environments

---

## COMPLETION STATUS

### ✅ **ALL TASKS COMPLETED**

#### **Section A: Practical Coding Tasks** ✅ **COMPLETED**
- ✅ **Task 1**: Home page route serving HTML
- ✅ **Task 2**: Profile route returning JSON data  
- ✅ **Task 3**: Login authentication with proper responses
- ✅ **Task 4**: Logout route with username parameter
- ✅ **Task 5**: Error handling middleware

#### **Section B: Short Answer Questions** ✅ **COMPLETED**
- ✅ **Task 6**: Complete explanation of `express.Router()`
- ✅ **Task 7**: Comprehensive error handling implementation guide

#### **Section C: Bonus** ✅ **COMPLETED**
- ✅ **Task 8**: Dynamic port binding explanation

**Total: 8/8 tasks completed (100%)**

All practical tasks have been implemented, tested, and verified working. All theoretical questions have been answered with detailed explanations.

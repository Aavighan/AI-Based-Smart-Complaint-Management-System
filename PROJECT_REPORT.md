# Project Report: AI-Based Smart Complaint Management System

## 1. Introduction
The **AI-Based Smart Complaint Management System** is a modern, comprehensive solution designed to automate and streamline the process of registering, tracking, and resolving user complaints. Traditional systems rely heavily on manual categorization, leading to delays and inefficiencies. By integrating Artificial Intelligence (Google Gemini API), this project automatically parses user complaints to assign priority, suggest the correct department, and generate a summary, drastically reducing administrative overhead.

## 2. Objectives
- To provide a seamless platform for users to register issues.
- To utilize Natural Language Processing (NLP) to analyze complaints automatically.
- To maintain a secure, role-based architecture ensuring data privacy.
- To provide a real-time tracking dashboard for users and administrators.

## 3. Technology Stack
- **Frontend Layer**: React.js, React Router DOM, Tailwind CSS (for rapid, responsive UI development), Axios.
- **Backend Layer**: Node.js, Express.js.
- **Database Layer**: MongoDB (NoSQL) with Mongoose ORM.
- **AI Integration**: Google Gemini API via \`@google/generative-ai\` SDK.
- **Authentication**: JSON Web Tokens (JWT) and Bcrypt for secure password hashing.

## 4. Architecture
The project follows a standard **MVC (Model-View-Controller)** architecture on the backend, ensuring a clean separation of concerns:
- **Models**: Defines the MongoDB schemas (\`User.js\`, \`Complaint.js\`).
- **Controllers**: Contains business logic (\`authController.js\`, \`complaintController.js\`, \`aiController.js\`).
- **Routes**: Directs HTTP requests to appropriate controllers.
- **Middleware**: Handles JWT verification and error handling.

## 5. Database Schema
### UserSchema
- \`username\` (String, Required)
- \`email\` (String, Required, Unique)
- \`password\` (String, Required, Hashed)

### ComplaintSchema
- \`name\` (String), \`email\` (String)
- \`title\` (String), \`description\` (String, min 10 chars)
- \`category\` (String), \`location\` (String)
- \`status\` (String, Enum: ['Pending', 'In Progress', 'Resolved'], Default: 'Pending')
- **AI Fields**: \`priority\` (String), \`department\` (String), \`summary\` (String), \`autoResponse\` (String)

## 6. API Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| \`/api/auth/signup\` | POST | Registers a new user |
| \`/api/auth/login\` | POST | Authenticates user & returns JWT |
| \`/api/complaints\` | POST | Submits a new complaint |
| \`/api/complaints\` | GET | Retrieves all complaints (supports filters) |
| \`/api/complaints/:id\` | GET | Retrieves single complaint |
| \`/api/ai/analyze\` | POST | Calls Gemini API to analyze text |

## 7. Authentication Flow
1. User submits credentials to \`/api/auth/login\`.
2. Backend verifies hash via Bcrypt.
3. Backend issues a signed JWT.
4. Frontend stores JWT in \`localStorage\`.
5. Subsequent API calls include JWT in the \`Authorization: Bearer <token>\` header.
6. Backend \`protect\` middleware validates token before allowing access to secure routes.

## 8. AI Integration Explanation
The AI integration is handled in the \`aiController.js\` using the **Gemini 1.5 Flash** model. When a user submits a complaint form, the frontend first makes a background call to \`/api/ai/analyze\`. The backend constructs a prompt containing the Title, Description, and Category, instructing the LLM to output a strict JSON format containing:
- **Priority**: Extracted based on the severity of the text.
- **Department**: Recommended handling authority.
- **Summary**: A 1-sentence TL;DR.
- **Auto Response**: A polite automated acknowledgement.
This parsed JSON is then merged with the original form data and saved to MongoDB.

## 9. Screenshots Placeholders
*Instructors/Examiners: Please refer to the submitted document where the following screenshots are attached:*
1. **[Screenshot 1]**: Login & Registration Pages.
2. **[Screenshot 2]**: Main Dashboard with Statistics.
3. **[Screenshot 3]**: AI-Powered Complaint Submission Form.
4. **[Screenshot 4]**: Complaint Detail View showing AI Insights (Priority, Summary).
5. **[Screenshot 5]**: MongoDB Atlas Collection View showing stored AI fields.
6. **[Screenshot 6]**: Postman API Testing (JWT Auth & AI Route).

## 10. Output Explanation
The application successfully demonstrates the ability to offload manual categorization tasks to an AI model. Testing shows that the Gemini model accurately classifies "Water leakage in sector 4" as High/Medium priority belonging to the "Water Department", demonstrating the core intelligent feature of the platform.

## 11. Conclusion
This project successfully fulfills all the requirements of a modern Full Stack web application, combining secure MERN architecture with cutting-edge AI capabilities. It demonstrates practical application of Generative AI in solving real-world administrative bottlenecks.

## 12. Future Scope
- **Email/SMS Integration**: Automatically send the \`autoResponse\` via Nodemailer or Twilio.
- **Admin Dashboard Features**: Add chart visualization (Chart.js) for complaint analytics.
- **Location Mapping**: Integrate Google Maps API to visualize complaints geographically.

Raghavendra G
1. Admin Login (Public)

• Method: POST
• URL: http://localhost:5000/api/v1/auth/login
• Body (JSON):json
{
  "username": "admin",
  "password": "Admin@123"
}
Use code with caution.

2. Create New Course (Admin Only)

• Method: POST
• URL: http://localhost:5000/api/v1/courses
• Headers: Authorization: Bearer <ADMIN_TOKEN>
• Body (JSON):json
{
  "courseName": "Node.js Microservices",
  "description": "Building scalable backend services",
  "noOfDays": 2,
  "schedules": [
    { "date": "2026-12-15", "startTime": "14:00", "endTime": "15:00" },
    { "date": "2026-12-17", "startTime": "14:00", "endTime": "15:00" }
  ]
}
Use code with caution.

3. View All Courses (Admin & Student)

• Method: GET
• URL: http://localhost:5000/api/v1/courses?search=&page=1&limit=10
• Headers: Authorization: Bearer <ADMIN_TOKEN>

4. View Single Course Details (Admin & Student)

• Method: GET
• URL: http://localhost:5000/api/v1/courses/1
• Headers: Authorization: Bearer <ADMIN_TOKEN>

5. Edit / Update Course (Admin Only)

• Method: PUT
• URL: http://localhost:5000/api/v1/courses/1
• Headers: Authorization: Bearer <ADMIN_TOKEN>
• Body (JSON):json
{
  "courseName": "Node.js Microservices Updated",
  "noOfDays": 1,
  "schedules": [
    { "date": "2026-12-16", "startTime": "15:00", "endTime": "16:00" }
  ]
}
Use code with caution.

6. Delete Course (Admin Only)

• Method: DELETE
• URL: http://localhost:5000/api/v1/courses/1
• Headers: Authorization: Bearer <ADMIN_TOKEN>







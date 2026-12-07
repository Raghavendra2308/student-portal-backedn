
Raghavendra G

1. Student Registration (Public)

• Method: POST
• URL: http://localhost:5000/api/v1/auth/register
• Body (JSON):json
{
  "firstName": "Kiran",
  "lastName": "Kumar",
  "email": "kiran@student.com",
  "username": "kiran123",
  "password": "Password@123"
}
Use code with caution.

2. Student Login (Public)

• Method: POST
• URL: http://localhost:5000/api/v1/auth/login
• Body (JSON):json
{
  "username": "kiran123",
  "password": "Password@123"
}
Use code with caution.

3. Browse All Available Courses (Select Courses Tab)

• Method: GET
• URL: http://localhost:5000/api/v1/courses?search=&page=1&limit=10
• Headers: Authorization: Bearer <STUDENT_TOKEN>

4. Select / Enroll in a Course (With Time-Clash Check)

• Method: POST
• URL: http://localhost:5000/api/v1/enrollments/select
• Headers: Authorization: Bearer <STUDENT_TOKEN>
• Body (JSON):json
{
  "courseId": 1
}
Use code with caution.

5. View My Selected Courses (Selected Courses Tab)

• Method: GET
• URL: http://localhost:5000/api/v1/enrollments/my-courses
• Headers: Authorization: Bearer <STUDENT_TOKEN>

6. Drop / Unregister a Course

• Method: DELETE
• URL: http://localhost:5000/api/v1/enrollments/drop/1
• Headers: Authorization: Bearer <STUDENT_TOKEN>

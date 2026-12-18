# EduCourse Video Belajar

## Introduction
Educourse is an edutech web application that provides a variety of online courses to support users in developing their skills and knowledge.

Users can explore and enroll in courses that match their learning needs, while administrators can manage course content through dedicated admin-only controls.

## Overview
Access to learning opportunities can still be limited by geographical barriers, time constraints, and financial considerations. These challenges can make it difficult for individuals to develop new skills and pursue their desired career paths.

Educourse was developed to address these challenges by providing a more flexible and accessible learning platform, allowing users to explore learning opportunities based on their individual needs and goals.

This project was developed as part of the final assessment and graduation requirements of a Full Stack Web Developer Bootcamp, serving as a practical application of the technical skills and knowledge gained throughout the program.
## Preview
**Course API Response**

Displays course data retrieved through a GET endpoint,
combining related data from multiple database tables.

<img width="800" alt="endpoint" src="https://github.com/user-attachments/assets/ef0137ed-368f-4ba8-962e-8de9f12c1449" />

**Database Schema**

Overview of the database structure and relationships
between tables.

<img width="800" alt="educourse" src="https://github.com/user-attachments/assets/338d7529-f528-4a28-ac6c-c1fd8d3e9f62" />

## Key Features

- **Entity Management (CRUD):** Provides RESTful API endpoints for managing users, tutors, categories, courses, and course reviews, including partial updates, soft deletion, and data restoration.

- **Course Data Aggregation:** Implements a course listing endpoint that combines related data from multiple database tables, including tutor information, total reviews, and average ratings, into a structured JSON response for frontend consumption.

- **Validation & Error Handling:** Implements centralized input validation, business logic validation, password hashing with bcrypt, and global error handling for consistent and user-friendly API responses.

- **Database & Infrastructure:** Uses MySQL with `mysql2/promise` connection pooling and environment-based configuration for database connectivity.

## Tech Stack
- Node.js
- Express.js
- MySQL
- Mysql2(driver)

## Author
- Github : https://github.com/esajayantika
- Linkedin : https://linkedin.com/in/i-putu-esa-jayantika

**Related Repositories:**
- [Frontend Repository](https://github.com/esajayantika/E-Course-VideoBelajar)
- [Backend Repository](https://github.com/esajayantika/Educourse-Back-End)

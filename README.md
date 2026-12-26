# Student Management System

## Assignment 1: Angular Frontend

### Project Description

The Student Management System is a web application
developed using Angular.

It allows users to register, view, search, update
and delete student records.

## Technologies Used

- Angular
- TypeScript
- HTML
- CSS
- Angular Reactive Forms
- Angular Routing
- Git and GitHub

## Features

1. Dashboard displaying total students
2. Add Student
3. View Students
4. Search Students
5. Edit Student
6. Delete Student
7. Form Validation
8. Duplicate Email Validation
9. Responsive User Interface

## Student Fields

- Student ID
- Full Name
- Email
- Course
- Age

## Validation Rules

- Full Name: Required, minimum 2 characters
- Email: Required, valid format and unique
- Course: Required
- Age: Between 16 and 100

## How to Run

1. Install Node.js and Angular CLI.
2. Open the project in VS Code.
3. Open the terminal.
4. Run:

   npm install

5. Start the application:

   ng serve

6. Open:

   http://localhost:4200

## Project Structure

src/app/
- models/
- services/
- components/
  - dashboard/
  - student-list/
  - student-form/
- app.routes.ts

## Data Storage

The application currently uses an in-memory array
inside StudentService.

Data is not permanently stored and may be lost
after refreshing the browser.

## Future Improvements

- Spring Boot backend integration
- MySQL database
- REST API integration
- Authentication and authorization

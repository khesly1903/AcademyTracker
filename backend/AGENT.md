## Main Purpose

Main purpose of this project is helping the academies with managing their students, programs, and attendance.

## Tech Stack

- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Backend Framework**: NestJS
- **Environment**: Dotenv for configuration.

## Main Tables

- User
- Admin
- Instructor
- Student
- StudentContact
- Program
- Session
- Enrollment
- Attendance
- Skill

## Table Descriptions

Everything has an `uuid`, `createdAt`, `updatedAt`, and `deletedAt`. _Note: We will implement a soft-delete mechanism in Prisma to hide `deletedAt` records by default._

### Users & Roles

- **User**: Centralized login system to support authentication, role-based access control (RBAC), and future scalability. Contains `email`, `passwordHash`, `role` enum (admin, instructor, parent, student), and `isActive` boolean. Other entities like Admin, Instructor, StudentContact, and Student will link to this table via `userId` FK.
- **Admin**: Admin is the owner of the academy. Has a relationship to `User`. They can do everything. It is mainly for authorization initially.
- **Instructor**: Instructor is a person that has basic name, surname, phone number, email, etc. Has a relationship to `User`. Also has a list of programs that they are teaching.

### Students & Contacts

- **Student**: It has mainly 2 types: child student and adult student (`studentType` enum). If student is child, then they must connect with a parent and emergency contact. But if the student is adult, then they don't have to connect with a parent or emergency contact. Adult students have a phone number. Child students might lack a phone number; we will get it from the parent's phone number area. Both have common fields like name, surname, birthDate, gender, etc. Optionally links to `User` for future login capability.
- **StudentContact**: Extended to support real-world academy needs. Links to `Student`. Contains fields: `relationshipType` enum (mother, father, guardian, emergency, relative, spouse), `isPrimary`, `isEmergency`, `canPickupStudent`, `legalGuardian`, `priority`, and `notes`. Optionally links to `User` if the parent has a login.

### Programs & Scheduling

- **Program**: Program is a generic type. It can be a class, make-up class, event etc. It stores name, type (class, make-up class, event etc. up to user), description, startDate, endDate, duration, min age, max age, difficulty, `capacity`. A Program has many Sessions, and many Skills (prerequisites, and taught skills).
- **Session**: Session represents a specific occurrence in a Program schedule. It contains detailed scheduling info: `programId`, `instructorId` (assignment per session), `date`, `startTime`, `endTime`, `location`, `room`, `isCancelled`, `makeupForSessionId` (self-reference for make-up classes), and `notes`.
- **Enrollment**: Links a Student to a Program indicating they are registered.
- **Skill**: Separate model to manage Prerequisites and Gained Skills for Programs via Many-to-Many relationship.

### Operations

- **Attendance**: Records if a Student attended a specific Session. Includes `studentId`, `sessionId`, `status` enum (present, absent, late, excused), `checkedByInstructorId`, and `notes`.

## Backend Architecture Improvements

### 1. Modular Structure

Use a modular structure in the NestJS framework for easier maintenance, clear boundaries, and team collaboration friendly environment.
**Recommended Modules**:

- `auth`
- `users`
- `academies`
- `students`
- `student-contacts`
- `instructors`
- `programs`
- `sessions`
- `attendance`
- `skills`
- `payments`
- `notifications`
- `reports`
- `audit-log`

### 2. DTO Validation

All incoming requests must be validated.
**Approach**:

- Use DTO classes.
- Validate request body, params, and query.
- Reject invalid data early.

**Validation Examples**:

- Email format
- Phone number format
- Age restrictions
- Program capacity rules
- Session time conflicts

**Benefits**:

- Prevent bad data
- Improve security
- Clear API errors
- Easier debugging

# US 5.1.3

## 1. Context
*As a Patient, I want to register for the healthcare application, so that I can create a user profile and book appointments online.*

## 2. Requirements

### Q&A
* Q1: Can patients update their medical history in the same way as profile details?
* A1: No, updates to medical history require approval by a healthcare professional. Patients can view their medical history but cannot directly modify it.

* Q2: The first acceptance criteria mentions that patients can update profile details, such as contact information. However, contact information typically belongs to the patient profile, not the user profile. Can patients update both their user profile and patient profile information?
* A2:Yes, patients can update their contact information, which is part of the patient profile. When updating sensitive data, such as a phone number or email, the system will require verification (e.g., sending a confirmation email) before changes are applied. This ensures data integrity and security.

* Q3: The feature 5.1.3 asks for the full registration, but doesn't say anything about profiles that already exist.
* A3: There is no option for someone who is not a patient of the system to register as a user.

### Acceptance Criteria
- Patients can self-register using the external IAM system.
- During registration, patients provide personal details (e.g., name, email, phone) and create a profile.
- The system validates the email address by sending a verification email with a confirmation link.
- Patients cannot list their appointments without completing the registration process.


## 3. Analysis

### Inputs & Outputs
* Inputs:
    * Patient provides email and password.

* Outputs:
    * Patient profile.

### Domain Concepts
* Patient: Represents an individual receiving medical care with attributes such as name, date of birth, contact info, and medical history.
* User: Represents a system user with roles like Patient, Admin, or Staff (Doctor, Nurse, etc.).

### Rules:
* Patients self-register using IAM and have profiles linked in the backoffice system.
* Patients as users can only verify their information after being linked with their profile.

## 4. Design

### Class Diagram

* Patient
    * Attributes: firstName, lastName, dateOfBirth, gender, medicalRecordNumber, contactInformation, allergies, emergencyContact, appointmentHistory

* User
    * Attributes: username, role, status 

### SSD


### Tests
- Test Case 1: Verify that a patient can successfully self-register and receive a verification email.
- Test Case 2: Check that the verification email contains a valid confirmation link.
- Test Case 3: Ensure that a patient cannot access appointment features until email verification is completed.
- Test Case 4: Validate that the system handles duplicate email registrations appropriately.

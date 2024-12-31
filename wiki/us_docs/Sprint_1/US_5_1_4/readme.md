# US 5.1.4

## 1. Context
*As a Patient, I want to update my user profile, so that I can change my personal
details and preferences.*

## 2. Requirements

### Q&A
Q1: Can patients update their medical history in the same way as profile details?
A1: No, updates to medical history require approval by a healthcare professional. Patients can view their medical history but cannot directly modify it.
Q2: The first acceptance criterion mentions that patients can update profile details, such as contact information. However, contact information typically belongs to the patient profile, not the user profile. Can patients update both their user profile and patient profile information?
A2: Yes, patients can update their contact information, which is part of the patient profile. When updating sensitive data, such as a phone number or email, the system will require verification (e.g., sending a confirmation email) before changes are applied. This ensures data integrity and security.
Q3: What do preferences mean in the patient profile?
A3: Preferences are for now related to marketing consent or not by the patient, or other related GDPR preferences.

### Acceptance Criteria
* Patients can log in and update their profile details (e.g., name, contact information, preferences).
* Changes to sensitive data, such as email, trigger an additional verification step (e.g., confirmation email).
* All profile updates are securely stored in the system.
* The system logs all changes made to the patient's profile for audit purposes.


## 3. Analysis

### Inputs & Outputs
* Inputs: 
  * Patient provides updated profile details (name, contact info, preferences).
  * For sensitive updates (e.g., email), additional verification input is needed.

* Outputs:
  * Updated patient profile stored in the system.
  * Verification email sent when sensitive information (e.g., email) is updated.
  * Logs containing profile update events for audit purposes. 

### Domain Concepts
* Patient: Represents an individual receiving medical care with attributes such as name, date of birth, contact info, and medical history.
* User: Represents a system user with roles like Patient, Admin, or Staff (Doctor, Nurse, etc.).

### Rules:
* Patients self-register using IAM and have profiles linked in the backoffice system.

## 4. Design

### Class Diagram

* Patient 
  * Attributes: firstName, lastName, dateOfBirth, gender, medicalRecordNumber, contactInformation, allergies, emergencyContact, appointmentHistory

* User 
  * Attributes: username, role, email

### SSD


### Tests
- Test that a patient can successfully update non-sensitive profile details (e.g., name, phone number, preferences).
- Test that a patient can update their email address, triggering a verification email, and the system does not save the change until verified.
- Test that a patient can update their preferences (e.g., marketing consent).
- Test that all profile updates are logged in the audit system.
- Test that the system handles invalid input or errors gracefully.

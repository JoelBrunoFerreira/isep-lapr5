# US 5.1.3

## 1. Context
   As a Patient, I want to register for the healthcare application, so that I can create a user profile and book appointments online.

## 2. Requirements
   - Self-Registration:
     - Implement a registration interface that integrates with the external IAM system.
     - Allow patients to create an account by providing required details.
   - Data Collection:
     - Gather essential personal information, including:
        - First Name
        - Last Name
        - Email Address
        - Phone Number
   - Email Verification:
        - Send a verification email upon registration submission.
          - Include a confirmation link in the email that, when clicked, validates the email address.
   - Access Control:
     - Ensure patients cannot view or book appointments without completing the registration and verification process.

## 2.1 Non-Functional Requirements
   - Usability:
     - The registration interface must be user-friendly, with clear instructions and feedback mechanisms.
   - Security:
     - Implement secure handling of personal data in compliance with GDPR. 
     - Use secure protocols for email verification and data storage.
   - Performance:
     - The registration process should be quick and responsive, ensuring minimal delay for users.
   - Scalability:
     - The system should handle a growing number of registrations without degradation in performance.

## 3. Q&A
Q1 - In IAM external system, if a patient is signed in with a Google account and later uses another external system like Facebook, and both have different credentials, what happens?
A1 - Assume the system only supports one IAM integration at a time. The patient will need to choose one account to continue with and may need to reset or recover the other account if they wish to use it.

## 4. Acceptance Criteria
   Patients can self-register using the external IAM system.
   During registration, patients provide personal details (e.g., name, email, phone) and create a profile.
   The system validates the email address by sending a verification email with a confirmation link.
   Patients cannot list their appointments without completing the registration process.

## 5. Analysis
   Analyze the user flow to ensure a smooth registration experience.
   Identify potential bottlenecks in the email verification process.

## 6. Design
   
### 6.2. Class Diagram
   Patient Class
   Attributes: firstName, lastName, email, phone, allergies, medicalConditions, isVerified
   Methods: register(), sendVerificationEmail(), verifyEmail()

### 6.2. SSD
Level 1: ![ssd_n1.svg](ssd_n1.svg)
Level 2: ![ssd_n2.svg](ssd_n2.svg)
Level 3: ![ssd_n3.svg](ssd_n3.svg)
   
### 6.4. Tests
   - Test Case 1: Verify that a patient can successfully self-register and receive a verification email.
   - Test Case 2: Check that the verification email contains a valid confirmation link.
   - Test Case 3: Ensure that a patient cannot access appointment features until email verification is completed.
   - Test Case 4: Validate that the system handles duplicate email registrations appropriately.
   - Test Case 5: Confirm that optional data fields can be submitted without errors.

## 7. Implementation
   Implement the registration backend services using [chosen technology stack].
   Create the front-end registration interface following best UI/UX practices.

## 8. Integration/Demonstration
   Integrate the registration system with the external IAM and perform user acceptance testing.
   Demonstrate the registration flow, including email verification, in a user session.

## 9. Observations
   Ensure compliance with GDPR regarding the collection and processing of personal data during registration.
   Consider accessibility features to ensure that the registration process is inclusive for all users.
   Monitor registration metrics to identify and improve any areas of friction in the process.
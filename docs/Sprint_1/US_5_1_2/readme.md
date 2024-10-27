# US 5.1.2

## 1 - Context
As a Backoffice User (Admin, Doctor, Nurse, Technician), I want to reset my
password if I forget it, so that I can regain access to the system securely.


## 2 - Requirements Engineering
### 2.1 - Customer Specifications and Clarifications
From the client clarifications:
* Question: \
If there is no login with a password, for example with google authentication the US 5.1.2 - As a Backoffice user (Admin, Doctor, Nurse, Technician), I want to reset my password if I forget it, so that I can access the system securely again, doesn't that make sense?

> Anwer: \
Right. that requirement only applies if you use an internal IAM.


### 2.2 - Acceptance Criteria
    AC1: Patients can self-register using the external IAM system.

    AC2: During registration, patients provide personal details (e.g., name, email, phone) and create a profile.

    AC3: The system validates the email address by sending a verification email with a confirmation link.

    AC4: Patients cannot list their appointments without completing the registration process.
    

### 2.3 - Key aspects
    + Password reset request available to backoffice users.

    + New passwords must meet system complexity rules.


## 3 - Analysis
### 3.1 - Input Data:

    Typed data:
        - User's email (string)
        - User's new password (string)
        
### 3.2 - Output Data:

    Generated data:
        - User's new password (string)

### 3.3 - Success Scenario (Password Reset)
    Http status code 200 - Success
    - Message: Password updated successfully.

### 3.4 - Failure Scenarios (Password Reset)
    Http status code 404 - Error: Not Found
    Message: User doesn't exist

    Http status code 400 - Error: Bad Request
    Messages:
    - Passwords must be at least 12 characters
    - Passwords must have at least one non alphanumeric character
    - Passwords must have at least one digit ('0'-'9').
    - Passwords must have at least one uppercase ('A'-'Z').


## 4 - Design
### 4.3 - Sequence Diagrams
#### Logic View - Level 1
![Sequence Diagram - Level 1](SSD_L1.puml)
#### Logic View - Level 2
![Sequence Diagram - Level 2](SSD_L2.puml)
#### Logic View - Level 3
![Sequence Diagram - Level 3](SSD_L3.puml)


## 5 - Tests


## 6 - Observations
*NA*
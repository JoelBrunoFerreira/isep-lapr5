# US 5.1.7

## 1 - Context
As a Patient, I want to log in to the healthcare system using my external IAM
credentials, so that I can access my appointments, medical records, and other
features securely.


## 2 - Requirements Engineering
### 2.1 - Customer Specifications and Clarifications
From the client clarifications:
* Question: \
If we choose an internal IAM, we won't be able to meet the requirement of Us 5.1.7 (As a Patient, I want to
log in to the healthcare system using my external IAM), right?  In this case, do we ignore this Us?

> Anwer: \
In this case, they should understand this requirement as:
As a Patient, I want to log in to the healthcare system using my internal IAM


### 2.2 Acceptance Criteria
    AC1: Patients log in via an external Identity and Access Management (IAM) provider (e.g., Google Facebook, or hospital SSO).

    AC2: After successful authentication via the IAM, patients are redirected to the healthcare system with a valid session.

    AC3: Patients have access to their appointment history, medical records, and other features relevant to their profile.

    AC4: Sessions expire after a defined period of inactivity, requiring reauthentication.
    
### 2.3 - Key aspects
    + Patients log in using external IAM credentials.
    + Successful login provides secure access to patient-specific data.
    + Session expires after inactivity, requiring re-authentication.


## 3 - Analysis
### 3.1 - Input Data:

    +Typed data:
        - User's email
        - User's password
        
### 3.2 - Output Data:

    +Generated data:
        - Name (string)
        - PhoneNumber (string)
        - Email (boolean)
        - Token (string)

### 3.3 - Success Scenario (Patient Login)
    Http status code 200 - Success

### 3.4 - Failure Scenarios (Patient Login)
    Http status code 401 - Error: Unauthorized
    Message: Invalid username

    Http status code 401 - Error: Unauthorized
    Messages: Username not found or password is incorrect :(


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


![alt text](Isolated.png "Title")
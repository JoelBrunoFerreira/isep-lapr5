# US 5.1.1

## 1 - Context
As an Admin, I want to register new backoffice users (e.g., doctors, nurses,
technicians, admins) via an out-of-band process, so that they can access the
backoffice system with appropriate permissions


## 2 - Requirements Engineering
### 2.1 - Customer Specifications and Clarifications
From the client clarifications:
* Question: \
I'd like to clarify a point about user story 5.1.1, specifically in relation to the requirement that mentions that backoffice users receive a configuration link to set their password and activate their accounts. 
Will the password that users set be for logging into Google IAM (in this case we're using google IAM) or will it be a separate password for accessing the application? If it is a separate password, what is its relevance, bearing in mind that the client said that both backoffice users and patients must authenticate via IAM? Also, will this password be stored in the database?

> Anwer: \
If you are using an external IAM, the password creation/management aspects are handled by the IAM and not by the system, so receiving a link to set the password is not applicable.

* Question: \
In a previous answer you said: "If you are using an external IAM (e.g., Google, Azzure, Linkedin, ...) the backoffice user must first create their account in the IAM provider and then pass the credential info to the admin so that the user account in the system is "linked" with the external identity provider." However, in the acceptance criteria it says "- Backoffice users (e.g., doctors, nurses, technicians) are registered by an Admin via an internal process, not via self-registration.". So should the backoffice user first be registered (by himself) in the IAM and then pass the info (email and password?) to the admin so that he creates his account? Or should he only register himself in the IAM after the admin creates his account in the system and providing the staff user his hospital's email? Can you clarify a little bit more what do you want to see as the process flow? 
In another answer you said: "the username is the "official" email address of the user. for backoffice users, this is the mechanographic number of the collaborator, e.g., D240003 or N190345, and the DNS domain of the system. For instance, Doctor Manuela Fernandes has email "D180023@myhospital.com"."
If we use a DNS domain like the one above and, so, those emails do not actually exist, how can staff receive the confirmation link to activate their account?

> Anwer: \
The username is the "official" email address of the user. for backoffice users, this is the mechanographic number of the collaborator, e.g., D240003 or N190345, and the DNS domain of the system. For instance, Doctor Manuela Fernandes has email "D180023@myhospital.com". The system must allow for an easy configuration of the DNS domain (e.g., environment variable).
For patients, the username is the email address provided in the patient record and used as identity in the external IAM. for instance patient Carlos Silva has provided his email csilva98@gmail.com the first time he entered the hospital. That email address will be his username when he self-registers in the system

### 2.2 Acceptance Criteria
    AC1: Backoffice users (e.g., doctors, nurses, technicians) are registered by an Admin via an internal process, not via self-registration.

    AC2: Admin assigns roles (e.g., Doctor, Nurse, Technician) during the registration process.

    AC3: Registered users receive a one-time setup link via email to set their password and activate their account.

    AC4: The system enforces strong password requirements for security.
    
    AC5: A confirmation email is sent to verify the user’s registration.

### 2.3 - Key aspects
    + Only Admins can register new backoffice users.

    + Admin assigns roles during registration.

    + The system enforces strong passwords and verifies registration via a confirmation email.


## 3 - Analysis
### 3.1 - Input Data:

    Typed data:
        - User's email (string)
        - Role (string)
        - User's password (string)
        - IsActive (boolean)
        
### 3.2 - Output Data:

    Generated data:
        - Username (string)
        - Email (string)
        - Role (string)
        - IsActive (boolean)
        - Token (string)

### 3.3 - Success Scenario (Backoffice User Registration)
    Http status code 200 - Success

### 3.4 - Failure Scenarios (Backoffice User Registration)
    Http status code 400 - Bad Request
    Messages:
    - Invalid email format
    - Invalid role
    - Invalid password format
    - Username 'string@string.com' is already taken


## 4 - Design
### 4.3 - Sequence Diagrams
#### Logic View - Level 1
![Sequence Diagram - Level 1](SSD_L1.puml)
#### Logic View - Level 2
![Sequence Diagram - Level 2](SSD_L2.puml)
#### Logic View - Level 3
![Sequence Diagram - Level 3](SSD_L3.puml)


## 5 - Tests


## 7 - Observations
*NA*




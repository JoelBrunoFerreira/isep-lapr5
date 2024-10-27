# US 5.1.6

## 1 - Context
As a (non-authenticated) Backoffice User, I want to log in to the system using my
credentials, so that I can access the backoffice features according to my assigned
role.


## 2 - Requirements Engineering
### 2.1 - Customer Specifications and Clarifications
*NA*

### 2.2 Acceptance Criteria
    AC1: Backoffice users log in using their username and password.

    AC2: Role-based access control ensures that users only have access to features appropriate to their role (e.g., doctors can manage appointments, admins can manage users and settings).

    AC3: After five failed login attempts, the user account is temporarily locked, and a notification is sent to the admin.

    AC4: Login sessions expire after a period of inactivity to ensure security.
    
### 2.3 - Key aspects
    + Successful login grants access based on role.

    + Five failed login attempts trigger account lockout and Admin notification.

    + Sessions expire after inactivity.
    

## 3 - Analysis
### 3.1 - Input Data:

    +Typed data:
        - User's email (string)
        - User's password (string)

### 3.2 - Output Data:

    +Generated data:
        - Email (string)
        - Role (string)
        - IsActive (boolean)
        - Token (string)

### 3.3 - Success Scenario (Backoffice User Login)
    Http status code 200 - Success

### 3.4 - Failure Scenarios (Backoffice User Login)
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


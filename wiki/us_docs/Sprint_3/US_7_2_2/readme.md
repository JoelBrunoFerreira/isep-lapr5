# US 7.2.2

## 1 - Context
As an Admin, I want to add new Allergy, so that the Doctors can use it to update
the Patient Medical Record.


## 2 - Requirements Engineering
### 2.1 - Customer Specifications and Clarifications
From the client clarifications:


### 2.2 Acceptance Criteria
    AC1: 
    AC2:
    AC3: 
    AC4: 
    AC5: 

### 2.3 - Key aspects
    + 

    +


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
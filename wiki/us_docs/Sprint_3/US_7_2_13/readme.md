# US 7.2.13

## 1. Context

*As an Admin, I want to edit Specializations, so that I can update or correct information about the staff and operation type (procedure).*


## 2. Requirements

### Q&A
* Q1: What parameters can be edited?
* A1: It should be possible to edit the designation and description.



### Acceptance Criteria
- Code: Must conform to the selected classification system format and structure.
- Designation: Must be free text
- Description: Must allow free text input.

## 3. Analysis

### Inputs & Outputs
*  Input:
    - Admin must input the following details for an existing medical condition:
    - Designation: A short name for the designation, e.g. Cardiology.
    - Description: A detailed explanation of what the specialization consists.
 

*   Output:
    - An edited specialization is visible in the system.

### Domain Concepts
* Specialization: Represents a clinical diagnosis or health issue with attributes such as a code, designation, description.
* Admin: A user role responsible for managing the system, he's resposible for editing a specialization.

### Rules:
* Specializations must comply to the classification system chosen (e.g. SNOMED CT).


## 4. Design

### Class Diagram

* Specialization:
    - Code: String
    - Designation: String
    - Description: String

### SSD

Level 1:

![SSD_L1](SSD_L1.svg)

Level 2:

![SSD_L2](SSD_L2.svg)


Level 3:

![SSD_L3](SSD_L3.svg)




### Tests
* Unit Tests
    - Validate specialization code against classification system format.
    - Test validation feedback for incorrect or missing inputs.

* Integration Tests
    - Test editing a specialization and verify it's updated in the system.
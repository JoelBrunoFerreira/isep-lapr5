# US 7.2.11

## 1. Context

*As an Admin, I want to add new Specializations, so that I can update or correct information about the staff and operation type (procedure).*

## 2. Requirements

### Q&A
* Q1: The Specialization consist in what? Just a name or are there more fields?
* A1: A specialization has a code (for example, based on SNOMED CT (Systematized Nomenclature of Medicine - Clinical Terms)), a designation and an optional longer description


### Acceptance Criteria
- Code: Must conform to the selected classification system format and structure.
- Designation: Must be free text
- Description: Must allow free text input.

## 3. Analysis

### Inputs & Outputs
*  Input:
    - Admin must input the following details for a new medical condition:
    - Code: Must conform to the selected classification system (e.g., SNOMED CT, ICD-11).
    - Designation: A short name for the designation, e.g. Cardiology.
    - Description: A detailed explanation of what the specialization consists.
 

*   Output:
    - A saved specialization is visible in the system.

### Domain Concepts
* Specialization: Represents a clinical diagnosis or health issue with attributes such as a code, designation, description, and symptoms.
* Admin: A user role responsible for managing the system, he's resposible for specialization creation.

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
    - Test saving a specialization and verify it's available in the system.
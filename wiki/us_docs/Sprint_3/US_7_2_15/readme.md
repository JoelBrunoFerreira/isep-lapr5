# US 7.2.13

## 1. Context

*As an Admin, I want to list/search Specializations, so that I can see the details, and edit and **remove** Specializations.*

## 2. Requirements

### Q&A
n/a

### Acceptance Criteria
- Specialization to be deleted shall no longer be visible in the system.

## 3. Analysis

### Inputs & Outputs


*  Input:
    - Admin must select what specialization he want's to delete.


*   Output:
    - A deleted specialization is no longer visible in the system.

### Domain Concepts
* Specialization: Represents a clinical diagnosis or health issue with attributes such as a code, designation, description.
* Admin: A user role responsible for managing the system, he's resposible for deleting a specialization.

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
    - Test delete 

* Integration Tests
    - Test deleting a specialization and verify it's no longer available in the system.
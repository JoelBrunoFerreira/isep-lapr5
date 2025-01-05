# US 7.2.4 

## 1. Context

*As an Admin, I want to add new Medical Condition, so that the Doctors can use it to update the Patient Medical Record.*

## 2. Requirements

### Q&A
* Q1: What will be the Medical Condition fields to input when adding?
* A1: It consists of a code (for example following ICD (International Classification of Diseases)), a designation and a longer description as well a list of common symptoms (symptoms are free text).

* Q2: Is this code automatic or is writen by the admin?
* A2: It must conform with the classficiation system you select, for instance, SNOMED CT (Systematized Nomenclature of Medicine - Clinical Terms) or ICD-11 (International Classification of Diseases, 11th Revision).

* Q3: What would be the maximum length of an allergy designation and description? 
* A3: Designation, max 100 characters, description, max 2048 characters.


### Acceptance Criteria
- Designation: Must be free text, alphanumeric with 100 chars max.
- Code: Must conform to the selected classification system format and structure.
- Description: Must allow free text input, with a maximum of 2048 characters.
- Common Symptoms: Must allow free text input for each symptom, without predefined structure.

## 3. Analysis

### Inputs & Outputs
*  Input:
    - Admin must input the following details for a new medical condition:
    - Code: Must conform to the selected classification system (e.g., SNOMED CT, ICD-11).
    - Designation: A short name for the condition, with a maximum length of 100 characters.
    - Description: A detailed explanation, with a maximum length of 2048 characters.
    - Common Symptoms: A list of symptoms, entered as free text.

*   Output:
    - A saved medical condition is visible in the system, ready for use by doctors.

### Domain Concepts
* Medical Condition: Represents a clinical diagnosis or health issue with attributes such as a code, designation, description, and symptoms.
* Admin: A user role responsible for managing the system, including creating and maintaining surgery rooms.

### Rules:
* Medical conditions must adhere to the classification system chosen (e.g., ICD-11 or SNOMED CT).
* Text fields must not exceed their respective character limits.


## 4. Design

### Class Diagram

* Medical Condition:
    - Code: String
    - Designation: String
    - Description: String
    - Symptoms: List of String

### Vista de Processo (SSD)
#### N1
![SSD_L1.png](SSD_L1.png)
#### N2
![SSD_L2.png](SSD_L2.png)
#### N3
![SSD_L3.png](SSD_L3.png)

### Tests
* Unit Tests
    - Validate medical condition code against classification system format.
    - Test maximum character limits for designation and description.
    - Test validation feedback for incorrect or missing inputs.

* Integration Tests
    - Test saving a medical condition and verifying its availability for doctors.
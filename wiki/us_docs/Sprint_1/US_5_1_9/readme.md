# US 5.1.9

## 1. Context

*As an Admin, I want to edit an existing patient profile, so that I can update their information when needed.*


## 2. Requirements

* Registration:
   * Admins update patient's profiles

* Data Collection:
   * Patient personal information:
      * Name
      * Date of birth
      * Gender
      * Phone Number
      * Email
      * Emergency contact
      * Medical record

   * Access Control:
      * Ensure only admin user can perform this action.


### 3.  Customer specifications and clarifications

*NA*

### 4 Acceptance criteria
   * **AC1:** Admins can search for and select a patient profile to edit.
   * **AC2:** Editable fields include name, contact information, medical history, and allergies.
   * **AC3:** Changes to sensitive data (e.g., contact information) trigger an email notification to the patient.
   * **AC4:** The system logs all profile changes for auditing purposes.
   
   

## 5. Analysis



## 6. Design
   
### 6.1. Class Diagram


### 6.2. SSD

Level 1: [SSD_L1](SSD_L1.puml)

Level 2: [SSD_L2](SSD_L2.puml)

Level 3: [SSD_L3](SSD_L3.puml)


## 7. Tests

Test Case 1: Ensure that the system allows admins to edit patient profiles.
Test Case 2: Ensure that the system validates and updates patient information accurately.
Test Case 3: Ensure that the system handles invalid or missing data appropriately.
Test Case 4: Ensure that the system sends notifications to patients when sensitive data is edited.
Test Case 5: Ensure that the system logs all profile changes for auditing purposes.


## 8. Observations

*NA*
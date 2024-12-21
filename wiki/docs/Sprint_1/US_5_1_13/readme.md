# US 5.1.13

## 1. Context

*As an Admin, I want to edit a staff’s profile, so that I can update their information.*


## 2. Requirements

* Registration:
   * Admins update staff's profiles

* Data Collection:
   * Staff personal information:
      * Name
      * Staff ID
      * Phone number
      * Specialization
      * License number

   * Staff professional information:
      * Availability slots

   * Access Control:
      * Ensure only admin user can perform this action.

### 3.  Customer specifications and clarifications

* **Q1** - What is the staff profile search criteria?
* **A1** - Staff shall be able to be found by staffID, license number, name, specialization or phone number.


### 4 Acceptance criteria
   * **AC1:** Admins can search for and select a staff profile to edit.
   * **AC2:** Editable fields include contact information, availability slots, and specialization.
   * **AC3:** The system logs all profile changes, and any changes to contact information trigger a confirmation email to the staff member.
   * **AC4:** The edited data is updated in real-time across the system.
   
   

## 5. Analysis



## 6. Design
   
### 6.1. Class Diagram


### 6.2. SSD

Level 1: [SSD_N1](SSD_N1.puml)

Level 2: [SSD_N2](SSD_N2.puml)

Level 3: [SSD_N3](SSD_N3.puml)


## 7. Tests

- Test Case 1: Admin searches for an existing staff profile by name - AC1.
- Test Case 2: Admin searches for an existing staff profile by staffID - AC1.
- Test Case 3: Admin searches for an existing staff profile by license number - AC1.
- Test Case 4: Admin searches for an existing staff profile by specialization - AC1.
- Test Case 5: Admin searches for an existing staff profile by phone number  - AC1
- Test Case 6: Admin edits availability slots. - AC2
- Test Case 7: Admin edits staff specialization. - AC2
- Test Case 8: Admin edits staff contact information. - AC2
- Test Case 9: Check if profiles changes are logged. - AC3
- Test Case 10: Changes to contact information trigger an email confirmation to updated staff member. - AC3
- Test Case 11: Check if staff's availabilty slots changes are updated in scheduling system. - AC4


## 8. Observations

*NA*
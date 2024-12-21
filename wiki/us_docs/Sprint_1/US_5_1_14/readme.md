# US 5.1.14

## 1. Context

*As an Admin, I want to deactivate a staff profile, so that I can remove them from the hospital’s active roster without losing their historical data.*


## 2. Requirements

* Registration:
   * Admins deactivates staff's profiles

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
   * **AC1:** Admins can search for and select a staff profile to deactivate.
   * **AC2:** Deactivating a staff profile removes them from the active roster, but their historical data (e.g.,
appointments) remains accessible.
   * **AC3:** The system confirms deactivation and records the action for audit purposes.
   
   

## 5. Analysis



## 6. Design
   
### 6.1. Class Diagram


### 6.2. SSD

Level 1: [SSD_L1](SSDL1.puml)

Level 2: [SSD_L2](SSDL2.puml)

Level 3: [SSD_L3](SSDL3.puml)


## 7. Tests

- Test Case 1: Admin searches for an existing staff profile by name - AC1.
- Test Case 2: Admin searches for an existing staff profile by staffID - AC1.
- Test Case 3: Admin searches for an existing staff profile by license number - AC1.
- Test Case 4: Admin searches for an existing staff profile by specialization - AC1.
- Test Case 5: Admin searches for an existing staff profile by phone number  - AC1
- Test Case 6: Admin sets active status to false. - AC2


## 8. Observations

*NA*
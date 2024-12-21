# US 5.1.5

## 1. Context

*As a Patient, I want to delete my account and all associated data, so that I can exercise my right to be forgotten as per GDPR.*


## 2. Requirements

* Registration:
   * Patient deactivates staff's profiles

   * Access Control:
      * Ensure only admin user can perform this action.
      * Patient asks to the action to be performed.

### 3.  Customer specifications and clarifications



### 4 Acceptance criteria
   * **AC1:** Patients can request to delete their account through the profile settings.
   * **AC2:** The system sends a confirmation email to the patient before proceeding with account deletion.
   * **AC3:** Upon confirmation, all personal data is permanently deleted from the system within the legally
required time frame (e.g., 30 days).
   * **AC4:** Patients are notified once the deletion is complete, and the system logs the action for GDPR
compliance.
   * **AC5:** Some anonymized data may be retained for legal or research purposes, but all identifiable
information is erased.
   
   

## 5. Analysis



## 6. Design
   
### 6.1. Class Diagram


### 6.2. SSD

Level 1: [SSD_L1](SSDL1.puml)

Level 2: [SSD_L2](SSDL2.puml)

Level 3: [SSD_L3](SSDL3.puml)


## 7. Tests

- Test Case 1: Ensure that the system allows patients to request account deletion.
- Test Case 2: Ensure the patient profile is deactivated after account deletion.


## 8. Observations

*NA*
# US 5.1.10

## 1. Context

*As an Admin, I want to delete a patient profile, so that I can remove patients who
are no longer under care.*

## 2. Requirements

### Q&A
* Q1: When generating the audit record to log the deletion of patient profiles what patient information (if any) are we allowed to keep in the log for identification purposes? If none are the logs then only a record of deletion operations and not actually tied to the deletion of a specific patient?
* A1: It is part of your responsibilities within the scope of the data protection module and in accordance with the policy that you define.

### Acceptance Criteria
- Admins can search for a patient profile and mark it for deletion.
- Before deletion, the system prompts the admin to confirm the action.
- Once deleted, all patient data is permanently removed from the system within a predefined time frame.
- The system logs the deletion for audit and GDPR compliance purposes.

## 3. Analysis

### Inputs & Outputs
* Inputs:
    * Patient profile ID(MedicalRecordNumber)
    * Admin action confirmation for deletion.


* Outputs:
    * Patient profile deletion confirmation.
    * Patient profile deleted successfully.
    * Deletion log.

### Domain Concepts
* Patient Profile: Represents an individual receiving medical care with attributes such as name, date of birth, contact info, and medical history.
* Admin:  A user role responsible for managing the system, including creating and maintaining patient profiles.
* GDPR Module: Ensures that all data processing is compliant with GDPR regulations, including data deletion requests, anonymization, and retention of audit logs.

### Rules:
* The system must remove all personally identifiable information associated with a deleted patient profile within the time frame defined by the GDPR policy.
* Only anonymized metadata (e.g., operation ID, deletion timestamp) is kept in the audit logs for compliance purposes.
* Deleted profiles cannot be recovered once the data deletion process is completed.

## 4. Design

### Class Diagram

* Patient
    * Attributes: firstName, lastName, dateOfBirth, gender, medicalRecordNumber, contactInformation, allergies, emergencyContact, appointmentHistory

* Admin
  * Methods: searchPatient(), deletePatientProfile()
  
  * AuditLog
  * Attributes: logID, actionType, adminID, timestamp, metadata (anonymized)

### SSD


### Tests
- Test Admin confirmation prompt before deletion.
- Test for successful Patient profile deletion.
- Test deletion Log compliance.
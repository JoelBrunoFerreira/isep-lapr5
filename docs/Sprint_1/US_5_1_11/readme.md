# US 5.1.11

## 1. Context

*As an Admin, I want to list/search patient profiles by different attributes, so that I
can view the details, edit, and remove patient profiles.*

## 2. Requirements

### Q&A
* Q1: Can you be a bit more detailed on the filters you're looking to be applied in the patients listings?
* A1: Users should be able to search patients by: name, AND/OR email, AND/OR phone number, AND/OR medical record number, AND/OR date of birth, AND/OR gender.


### Acceptance Criteria
- Admins can search patient profiles by various attributes, including name, email, date of birth, or medical record number.
- The system displays search results in a list view with key patient information (name, email, date of birth).
- Admins can select a profile from the list to view, edit, or delete the patient record.
- The search results are paginated, and filters are available to refine the search results.

## 3. Analysis

### Inputs & Outputs
* Inputs:
    * Search query (name, email, phone number, medical record number, date of birth, gender)
    * Filter parameters (active/inactive status, date range, etc.)

* Outputs:
    * List of patient profiles matching the search criteria
    * Individual patient profile details for selected records
    

### Domain Concepts
* Patient Profile: Represents an individual receiving medical care with attributes such as name, date of birth, contact info, and medical history.
* User: Represents a system user with roles like Patient, Admin, or Staff (Doctor, Nurse, etc.).
* Admin:  A user role responsible for managing the system, including creating and maintaining patient profiles.

### Rules:
* Admins must have proper authentication and authorization to access patient profiles.
* Patient data must be kept confidential and comply with relevant privacy regulations.


## 4. Design

### Class Diagram

* Patient
    * Attributes: firstName, lastName, dateOfBirth, gender, medicalRecordNumber, contactInformation, allergies, emergencyContact, appointmentHistory

* User
    * Attributes: username, role(enum), email, status(enum)

* SearchCriteria

    * Attributes: name, email, phoneNumber, medicalRecordNumber, dateOfBirth, gender

* PatientService
    * Methods: searchPatients(criteria), getPatientById(id), editPatient(id, patientData), deletePatient(id)

### SSD


### Tests
- Test search functionality with valid and invalid criteria.
- Test filtering features.
- Test the ability to view, edit, and delete patient profiles.
- Verify access controls to ensure only authorized users can perform these actions.
- Ensure that error messages are displayed for invalid operations.
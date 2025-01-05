# US 7.2.14

## 1. Context

*As a Doctor, I want to include the access of the Patient Medical Record during the patient profile visualization and management, so that I manage it in that context.*

## 2. Requirements

### Q&A
* Q1: If im understanding the user story correctly, when the user opens de patient profile, it should be possible to view the data from the medical record, correct?
* A1: that's correct

* Q2: This US implies that the Doctor has access to the patient profile management functionalities, but those functionalities are assigned to the Admin according to the previous Sprint. Should we give the Doctor those permissions too?
* A2: for clarification, the Admin will be able to manage the user profile (as of sprint A) while the doctor will be able to manage the medical history/medical record. treat those as two separate responsibilities by two different user roles.
Keep in mind that during Sprint A, the medical record was a free text field, and now we are adding a "full-fledged" medical record management feature 


### Acceptance Criteria
- The doctor must be able to view the patient's medical record while managing the patient profile.
- The medical record should be accessible within the patient profile interface.
- The medical record data should be displayed in a clear, structured format.


## 3. Analysis

### Inputs & Outputs
* Inputs:
    - Patient ID (to fetch medical record linked to a specific patient).
    - Doctor's access permissions (to ensure only authorized users can access the medical record).

* Outputs:
    - Medical record data presented to the doctor within the patient profile view.


### Domain Concepts
* Doctor: A user role with permission to view the medical records of patients, but not to edit their profile.
* Medical Record: A structured data set containing the patient’s medical history, such as diagnoses, treatments, and test results.
* Patient Profile: A set of personal information about a patient, including demographics, medical records, and contact details. The profile is primarily managed by the admin.

## 4. Design

### Vista de Processo (SSD)
#### N1
![SSD_L1.png](SSD_L1.png)
#### N2
![SSD_L2.png](SSD_L2.png)
#### N3
![SSD_L3.png](SSD_L3.png)
### Tests
- Verify that the doctor can view the medical record from the patient profile.
- Verify that only doctors with proper permissions can access medical records.
- Verify that the medical record is presented clearly within the patient profile.
- Verify that an error message is displayed if the doctor does not have access to the medical record.
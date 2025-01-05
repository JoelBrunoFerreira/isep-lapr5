# US 7.2.8

## 1 - Context
As a Doctor, I want to create a Surgery Appointment, so that the Patient doesn’t need to wait for the automatically generated planning.

## 2 - Requirements Engineering
### 2.1 Acceptance Criteria
AC1: The Doctor must be authenticated to access the surgery appointment creation functionality.
AC2: The system must allow the Doctor to select a patient from the hospital's roster.
AC3: The system must allow the Doctor to specify the date and time for the surgery appointment.
AC4: The system must check for scheduling conflicts before confirming the surgery appointment.
AC5: The system should notify the patient and the surgical team upon successful appointment creation.
AC6: The system must automatically update the surgical planning to reflect the new appointment.

### 2.2 - Key Aspects
+ Authentication and authorization ensure that only authenticated Doctors can create appointments.
+ The date and time selection should be user-friendly, allowing easy navigation for the Doctor.
+ Conflict detection should ensure that no two surgeries are scheduled for the same time.
+ Notifications should be sent to relevant parties automatically after the appointment is created.
+ The system should seamlessly update the surgical planning to incorporate the new appointment.

## 3 - Analysis
### 3.1 - Input Data:
Typed data:
    - Patient (ID or name): Selected from the hospital roster.
    - Date and Time (datetime): Chosen by the Doctor for the surgery.
    - Surgery Type (string): Optional, specifies the type of surgery.

### 3.3 - Success Scenario (Create Surgery Appointment)
Http status code 201 - Created:
    The system successfully creates the surgery appointment and updates the planning.

### 3.4 - Failure Scenarios (Create Surgery Appointment)

Http status code 400 - Bad Request:
    Occurs if the input data is invalid (e.g., invalid date or time).
Http status code 401 - Unauthorized:
    Occurs if the Doctor is not authenticated or does not have permission.
Http status code 409 - Conflict:
    Occurs if a scheduling conflict is detected for the requested time.
Http status code 500 - Internal Server Error:
    Occurs if an unexpected error happens in the backend.


## 4 - Design
### 4.1 - Key Steps
The Doctor navigates to the "Create Surgery Appointment" page and selects a patient.
The Doctor specifies the date and time for the surgery appointment.
The system checks for scheduling conflicts.
If no conflict is found, the system confirms the appointment and updates the surgical planning.
The system sends notifications to the patient and surgical team.

### 4.3 - Sequence Diagrams
#### Logic View - Level 1
![SSD_L1.png](SSD_L1.png)
#### Logic View - Level 2
![SSD_L2.png](SSD_L2.png)
#### Logic View - Level 3
![SSD_L3.png](SSD_L3.png)

## 5 - Additional Considerations
1. **Validation**:
- Ensure that all input fields (patient, date, time) are validated for correctness.
- Conflict detection must be fast and accurate, especially during high-volume periods.
- Display user-friendly messages for scenarios like "Scheduling Conflict" or "Unexpected Error".
3. **Testing**:
- Unit tests for appointment creation logic (frontend and backend).
- Integration tests for the surgery scheduling process with various conflict scenarios.
- UI tests to ensure the appointment creation form behaves as expected.
4. **Performance**:
- Optimize database queries to detect scheduling conflicts efficiently.
- Consider implementing caching for frequent operations like available time slots.
5. **Security**:
- Authenticate and authorize all API requests.
- Log surgery appointments and any changes made for auditing purposes.


## 6 - References
REST API design for the POST /appointments endpoint.
React component design for the "Create Surgery Appointment" page.
Database schema and indexing strategies for efficient appointment creation and conflict detection.
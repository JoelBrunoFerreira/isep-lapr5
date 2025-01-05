# US 7.2.9

## 1 - Context
As a Doctor, I want to update a Surgery Appointment, so that I can override the automatically generated planning.

## 2 - Requirements Engineering
### 2.1 Acceptance Criteria
AC1: The Doctor must be authenticated to access the surgery appointment update functionality.  
AC2: The system must display the details of the selected surgery appointment for review and modification.  
AC3: The system must allow the Doctor to update the date, time, and other details of the surgery appointment.  
AC4: The system must check for scheduling conflicts before confirming the updates.  
AC5: The system should notify the patient and surgical team about the updated surgery appointment.  
AC6: The system must update the surgical planning to reflect the changes made.  

### 2.2 - Key Aspects
+ Authentication and authorization ensure that only authorized Doctors can update surgery appointments.  
+ The appointment update page should be user-friendly and intuitive.  
+ Scheduling conflict detection is critical to ensure operational integrity.  
+ Notifications should be sent automatically after an update is confirmed.  
+ The system should seamlessly incorporate the changes into the surgical planning system.  

## 3 - Analysis
### 3.1 - Input Data
Typed data:  
- Appointment ID (UUID): Identifier of the surgery appointment to be updated.  
- Patient (ID or name): Automatically populated from the existing appointment.  
- Updated Date and Time (datetime): Specified by the Doctor for the new schedule.  
- Surgery Type (string): Optional, specifies the type of surgery.  

### 3.2 - Success Scenario (Update Surgery Appointment)
**HTTP status code 200 - OK**:  
The system successfully updates the surgery appointment and reflects the changes in the planning.  

### 3.3 - Failure Scenarios (Update Surgery Appointment)
**HTTP status code 400 - Bad Request**:  
Occurs if the input data is invalid (e.g., invalid date or time).  

**HTTP status code 401 - Unauthorized**:  
Occurs if the Doctor is not authenticated or does not have permission.  

**HTTP status code 409 - Conflict**:  
Occurs if a scheduling conflict is detected for the updated time.  

**HTTP status code 500 - Internal Server Error**:  
Occurs if an unexpected error happens in the backend.  

## 4 - Design
### 4.1 - Key Steps
1. The Doctor navigates to the "Update Surgery Appointment" page and selects an existing appointment.  
2. The system retrieves and displays the current details of the surgery appointment.  
3. The Doctor updates the desired details (date, time, or surgery type).  
4. The system checks for scheduling conflicts.  
5. If no conflict is found, the system confirms the updates and adjusts the surgical planning.  
6. The system sends notifications to the patient and surgical team about the updated appointment.  

### 4.2 - Sequence Diagrams
#### Logic View - Level 1  
![SSD_L1.png](SSD_L1.png)
#### Logic View - Level 2  
![SSD_L2.png](SSD_L2.png)
#### Logic View - Level 3  
![SSD_L3.png](SSD_L3.png)

## 5 - Additional Considerations
1. **Validation**:  
   - Ensure that all input fields (date, time) are validated for correctness.  
   - Conflict detection must be fast and accurate to avoid delays.  
   - Provide clear error messages for scenarios like "Scheduling Conflict" or "Invalid Data".  

2. **Testing**:  
   - Unit tests for appointment update logic in both frontend and backend.  
   - Integration tests for the surgery appointment update process, covering conflict scenarios.  
   - UI tests to ensure the update functionality behaves as expected.  

3. **Performance**:  
   - Optimize database queries for retrieving and updating appointments.  
   - Cache frequent operations like fetching existing appointment details.  

4. **Security**:  
   - Authenticate and authorize all API requests for appointment updates.  
   - Log all updates for auditing and compliance purposes.  

## 6 - References
- REST API design for the PUT /appointments/{id} endpoint.  
- React component design for the "Update Surgery Appointment" page.  
- Database schema and indexing strategies for efficient appointment retrieval and update.  

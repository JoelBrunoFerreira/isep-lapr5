# US 5.1.19

## 1. Context

*As a Doctor, I want to list/search operation requisitions, so that I see the details, edit, and remove operation requisitions.*


## 2. Requirements

* Registration:
   * Doctor's edit patient operation request

* Data Collection:
   * Operation request:
      * Patient name
      * Operation type
      * Priority 
      * Status
      

### 2.1  Customer specifications and clarifications

* **Q1** - Which filters the doctor can apply to the Operation Requisition search?
* **A1** - The doctor can search and filter by operation type, patient name, patient medical record number, date range.


* **Q2** - 
When listing operation requests, should only the operation requests associated to the logged-in doctor be displayed?
* **A2** - Adoctor can see the operation requests they have submitted as well as the operation requests of a certain patient.


### 2.2 Acceptance criteria
   * **AC1:** Doctors can search operation requests by patient name, operation type, priority, and status.
   * **AC2:** The system displays a list of operation requests in a searchable and filterable view.
   * **AC3:** Each entry in the list includes operation request details (e.g., patient name, operation type, status).
   * **AC4:** Doctors can select an operation request to view, update, or delete it.
   
   

## 3. Analysis



## 4. Design
   
### 4.1. Class Diagram


### 4.2. SSD

Level 1: 

Level 2: 

Level 3: 


## 5. Tests

- Test Case 1: Doctor searches for operation requests by patient name - AC1.
- Test Case 2: Doctor searches for operation requests by operation type - AC1.
- Test Case 3: Doctor searches for operation requests by priority - AC1.
- Test Case 4: Doctor searches for operation requests by status - AC1.
- Test Case 5: Doctor uses search filters (patient name, operation type, priority, patient medical record number, date range).  - AC2
- Test Case 6: Operation request list is displayed. - AC2
- Test Case 7: Operation request list is filterable by patiant name. - AC2
- Test Case 8: Operation request list is filterable by operation type. - AC2
- Test Case 9: Operation request list is filterable by priority. - AC2
- Test Case 10: Operation request list is filterable by medical record number. - AC2
- Test Case 11: Operation request list has patient name, operation type and status. - AC3
- Test Case 12: Doctor can view operation request details. - AC4
- Test Case 13: Doctor can update operation request. - AC4
- Test Case 13: Doctor can delete operation request. - AC4



## 5. Implementation

*NA*

## 6. Integration/Demonstration

*NA*

## 7. Observations

*NA*
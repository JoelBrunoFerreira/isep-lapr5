# US 5.1.23

## 1. Context

*As an Admin, I want to list/search operation types, so that I can see the details,
edit, and remove operation types.*


## 2. Requirements

* Registration:
   * Admin's edit operation types

* Data Collection:
   * Operation types:
      * Name
      * Specialization
      * Status 
      * Required staff
      * Estimated duration
      

### 2.1  Customer specifications and clarifications

* **Q1** - Which filters the doctor can apply to the Operation Requisition search?
* **A1** - The doctor can search and filter by operation type, patient name, patient medical record number, date range.


### 2.2 Acceptance criteria
   * **AC1:** Admins can search and filter operation types by name, specialization, or status (active/inactive).
   * **AC2:** The system displays operation types in a searchable list with attributes such as name, required staff, and estimated duration.
   * **AC3:** Admins can select an operation type to view, edit, or deactivate it.
   
   

## 3. Analysis



## 4. Design
   
### 4.1. Class Diagram


### 4.2. SSD

Level 1: 

Level 2: 

Level 3: 


## 5. Tests

- Test Case 1: Admin searches for operation type by name - AC1.
- Test Case 2: Admin searches for operation type by specialization - AC1.
- Test Case 3: Admin searches for operation type by status (active/inactive). - AC1.
- Test Case 4: Admin combines search filters for operation types (name, specialization, status). - AC1.
- Test Case 5: Operation request list has required staff and estimated duration - AC2
- Test Case 6: Admin can view operation type details. - AC3
- Test Case 7: Admin can update operation type details. - AC3
- Test Case 8: Admin can deactivate operation type. - AC3



## 5. Implementation

*NA*

## 6. Integration/Demonstration

*NA*

## 7. Observations

*NA*
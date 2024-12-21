# US 5.1.22

## 1. Context

*As an Admin, I want to remove obsolete or no longer performed operation types, so that the system stays current with hospital practices.*


## 2. Requirements

* Registration:
   * Admin's deactivate operation types

* Data Collection:
   * Operation types:
      * Name
      * Specialization
      * Required staff
      * Estimated duration
      

### 3.  Customer specifications and clarifications
   * NA


### 4. Acceptance criteria
   * **AC1:** Admins can search for and mark operation types as inactive (rather than deleting them) to preserve historical records.
   * **AC2:** Inactive operation types are no longer available for future scheduling but remain in historical data.
   * **AC3:** A confirmation prompt is shown before deactivating an operation type.
   
   

## 5. Analysis



## 6. Design
   
### 6.1. Class Diagram


### 6.2. SSD

Level 1: [SSD_L1](SSDL1.puml)

Level 2: [SSD_L2](SSDL2.puml)

Level 3: [SSD_L3](SSDL3.puml)


## 7. Tests

- Test Case 1: Admin searches for operation type by name - AC1.
- Test Case 2: Admin searches for operation type by specialization - AC1.
- Test Case 3: Admin combines search filters for operation types (name, specialization, ...). - AC1.
- Test Case 4: Admin deactivates operation type - AC2.


## 8. Observations

*NA*
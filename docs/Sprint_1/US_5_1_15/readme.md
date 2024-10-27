# US 5.1.15

## 1. Context

*As an Admin, I want to list/search staff profiles, so that I can see the details, edit, and remove staff profiles.*


## 2. Requirements

* Registration:
   * Admin's edit staff profiles

* Data Collection:
   * Staff:
      * Name
      * Email
      * Phone number 
      * Activation status   
      

### 3.  Customer specifications and clarifications
   * NA


### 4. Acceptance criteria
   * **AC1:** Admins can search staff profiles by attributes such as name, email, or specialization.
   * **AC2:** The system displays search results in a list view with key staff information (name, email,
specialization).
   * **AC3:** Admins can select a profile from the list to view, edit, or deactivate.
   * **AC4:** The search results are paginated, and filters are available for refining the search results.
   

## 5. Analysis



## 6. Design
   
### 6.1. Class Diagram


### 6.2. SSD

Level 1: [SSDL1](SSDL1.puml)

Level 2: [SSDL2](SSDL2.puml)

Level 3: [SSDL3](SSDL3.puml)


## 7. Tests

- Test Case 1: Admin searches for staffs by name - AC1.
- Test Case 2: Admin searches for staffs by specialization - AC1.
- Test Case 3: Admin searches for staffs by status (active/inactive). - AC1.
- Test Case 4: Admin combines search filters for operation types (name, specialization, status). - AC1.
- Test Case 6: Admin can view staff details. - AC3
- Test Case 7: Admin can update staff details. - AC3
- Test Case 8: Admin can deactivate staff. - AC3


## 8. Observations

*NA*
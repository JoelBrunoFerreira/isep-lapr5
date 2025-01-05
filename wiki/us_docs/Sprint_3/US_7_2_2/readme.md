# US 7.2.2

## 1 - Context
As an Admin, I want to add new Allergy, so that the Doctors can use it to update
the Patient Medical Record.

## 2 - Requirements Engineering
### 2.1 Acceptance Criteria
    AC1: The Admin must be authenticated to access the "Add Allergy" functionality.
    AC2: The "Allergy Code" field must be unique and mandatory.
    AC3: The "Designation" field must be mandatory.
    AC4: If the form is submitted with invalid or incomplete data, an appropriate error message must be displayed.
    AC5: After successfully adding a new allergy, the Admin must see a success message confirming the operation.

### 2.2 - Key Aspects
    + Authentication and authorization must ensure that only Admin users can add allergies.
    + The system should validate the input data both on the frontend and backend.
    + Errors must be gracefully handled and communicated back to the Admin.
    + The new allergy should be persisted in the database (MongoDB) and available immediately for doctors to use.

## 3 - Analysis
### 3.1 - Input Data:

    Typed data:
        - allergyCode (string): Mandatory, must be unique.
        - designation (string): Mandatory.
        - description (string): Optional, can provide additional information.

### 3.3 - Success Scenario (Add new Allergy)
    Http status code 201 - Created:
        The allergy is successfully added and persisted in the database.
        Response includes the created allergy details.

### 3.4 - Failure Scenarios (Add new Allergy)
    Http status code 400 - Bad Request:
        Occurs if input data is invalid or missing mandatory fields.
    Http status code 401 - Unauthorized:
        Occurs if the Admin is not authenticated or does not have permission.
    Http status code 500 - Internal Server Error:
        Occurs if an unexpected error happens in the backend.

## 4 - Design
### 4.1 - Key Steps
1. The Admin accesses the "Add Allergy" page and fills out the form.
2. The frontend validates the form data and sends a POST request to the backend.
3. The backend validates the input data, maps it to a domain object, and persists it in the database.
4. The backend responds with success or an appropriate error message.

### 4.3 - Sequence Diagrams
#### Logic View - Level 1
![Sequence Diagram - Level 1](SSD_L1.svg)
#### Logic View - Level 2
![Sequence Diagram - Level 2](SSD_L2.svg)
#### Logic View - Level 3
![Sequence Diagram - Level 3](SSD_L3.svg)

## 5 - Additional Considerations
1. **Validation**:
   - The frontend must validate all fields before sending the data to the backend.
   - The backend must enforce validation to ensure data integrity.
2. **Error Handling**:
   - Ensure clear and user-friendly error messages for both validation and unexpected errors.
3. **Testing**:
   - Unit tests for input validation logic (frontend and backend).
   - Integration tests for API endpoints.
   - UI tests to ensure the form behaves as expected.
4. **Security**:
   - Ensure that only authenticated and authorized Admin users can add allergies.
   - Protect the endpoint against common vulnerabilities, such as injection attacks.

## 6 - References
1. MongoDB schema for allergies.
2. React component design for the "Add Allergy" page.
3. REST API design for the POST /allergies endpoint.


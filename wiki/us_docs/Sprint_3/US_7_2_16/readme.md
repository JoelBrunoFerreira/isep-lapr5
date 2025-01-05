# US 7.2.16

## 1 - Context
As a Admin, I want to update an Allergy, so that the information remains accurate and up-to-date for medical use.

## 2 - Requirements Engineering
### 2.1 Acceptance Criteria
    AC1: The Admin must be authenticated to access the "Update Allergy" functionality.
    AC2: The "Allergy Code" and "Designation" fields must not be empty.
    AC3: The Admin must be able to modify "Description" even if it's optional.
    AC4: The system must validate the updated data before saving it.
    AC5: The Admin must see a confirmation message upon successful update.

### 2.2 - Key Aspects
    + Authentication and authorization ensure only Admin users can update allergies.
    + Validation for required fields and data formats is enforced both on the frontend and backend.
    + Changes must be immediately reflected in the system for medical staff.

## 3 - Analysis
### 3.1 - Input Data:

    Typed data:
        - allergyCode (string): Mandatory.
        - designation (string): Mandatory.
        - description (string): Optional.

### 3.2 - Output Data:

    Updated data:
        - allergyCode (string)
        - designation (string)
        - description (string)

### 3.3 - Success Scenario (Update Allergy)
    Http status code 200 - Success:
        The allergy is successfully updated in the database, and a confirmation response is sent.

### 3.4 - Failure Scenarios (Update Allergy)
    Http status code 400 - Bad Request:
        Occurs if required fields are missing or invalid data is provided.
    Http status code 401 - Unauthorized:
        Occurs if the Admin is not authenticated or lacks proper authorization.
    Http status code 404 - Not Found:
        Occurs if the specified allergy does not exist.
    Http status code 500 - Internal Server Error:
        Occurs if an unexpected error happens in the backend.

## 4 - Design
### 4.1 - Key Steps
1. The Admin selects an allergy to update and edits the necessary fields.
2. The frontend validates the input data and sends a PUT request to the backend with the updated information.
3. The backend validates the data, updates the allergy record in the database, and returns a success response.
4. The frontend displays a confirmation message or an error message if the operation fails.

### 4.3 - Sequence Diagrams
#### Logic View - Level 1
![Sequence Diagram - Level 1](SSD_L1.svg)
#### Logic View - Level 2
![Sequence Diagram - Level 2](SSD_L2.svg)
#### Logic View - Level 3
![Sequence Diagram - Level 3](SSD_L3.svg)

## 5 - Additional Considerations
1. **Validation**:
   - Ensure required fields are not empty.
   - Validate input data formats (e.g., strings without special characters for "allergyCode").
2. **Error Handling**:
   - Display user-friendly messages for validation errors, non-existent allergies, or unexpected system failures.
3. **Testing**:
   - Unit tests for frontend and backend validation logic.
   - Integration tests for the PUT /allergies/{id} endpoint with valid and invalid data.
   - End-to-end tests to verify the full update workflow.
4. **Security**:
   - Authenticate and authorize all API requests.
   - Log updates for audit purposes.
5. **Performance**:
   - Optimize update operations to handle concurrent modifications gracefully.

## 6 - References
1. REST API design for the PUT /allergies/{id} endpoint.
2. React component design for the "Update Allergy" modal.
3. MongoDB schema for the allergy collection.

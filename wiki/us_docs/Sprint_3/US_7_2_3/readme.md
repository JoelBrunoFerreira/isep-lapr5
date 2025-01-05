# US 7.2.3

## 1 - Context
As an Admin, I want to search for existing allergies in the Hospital Roster.

## 2 - Requirements Engineering
### 2.1 Acceptance Criteria
    AC1: The Admin must be authenticated to access the search functionality.
    AC2: The system must allow searching by either "allergyCode" or "designation".
    AC3: Partial matches should be supported (e.g., entering part of a code or designation).
    AC4: If no matches are found, the system should display an appropriate "No results found" message.
    AC5: The search results must include "allergyCode", "designation", and "description" fields for each match.

### 2.2 - Key Aspects
    + Authentication and authorization ensure that only Admin users can access the search functionality.
    + The search should be case-insensitive and support partial matching.
    + Results should be displayed in a user-friendly format with relevant details.

## 3 - Analysis
### 3.1 - Input Data:

    Typed data:
        - allergyCode (string): Optional, used for filtering results.
        - designation (string): Optional, used for filtering results.

### 3.3 - Success Scenario (Search Allergies)
    Http status code 200 - Success:
        The system returns a list of allergies that match the search criteria.

### 3.4 - Failure Scenarios (Search Allergies)
    Http status code 400 - Bad Request:
        Occurs if the input data is invalid (e.g., contains unsupported characters).
    Http status code 401 - Unauthorized:
        Occurs if the Admin is not authenticated or does not have permission.
    Http status code 500 - Internal Server Error:
        Occurs if an unexpected error happens in the backend.

## 4 - Design
### 4.1 - Key Steps
1. The Admin navigates to the "Search Allergies" page and enters a search query.
2. The frontend validates the query and sends a GET request to the backend with the search criteria.
3. The backend queries the database for allergies matching the criteria and returns the results.
4. The frontend displays the results or an appropriate message if no matches are found.

### 4.3 - Sequence Diagrams
#### Logic View - Level 1
![Sequence Diagram - Level 1](SSD_L1.svg)
#### Logic View - Level 2
![Sequence Diagram - Level 2](SSD_L2.svg)
#### Logic View - Level 3
![Sequence Diagram - Level 3](SSD_L3.svg)

## 5 - Additional Considerations
1. **Validation**:
   - Ensure the search query is sanitized to prevent injection attacks.
   - Support case-insensitive and partial matching for user convenience.
2. **Error Handling**:
   - Display user-friendly messages for scenarios like "No results found" or system errors.
3. **Testing**:
   - Unit tests for search query validation (frontend and backend).
   - Integration tests for the GET /allergies endpoint with various search criteria.
   - UI tests to ensure the search bar behaves as expected.
4. **Performance**:
   - Optimize database queries to handle large datasets efficiently.
   - Consider implementing server-side pagination for extensive result sets.
5. **Security**:
   - Authenticate and authorize all API requests.
   - Log search queries for auditing purposes.

## 6 - References
1. REST API design for the GET /allergies endpoint.
2. React component design for the "Search Allergies" page.
3. MongoDB schema and indexing strategies for optimized search queries.

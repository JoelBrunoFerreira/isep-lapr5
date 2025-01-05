# US 7.2.10

## 1. Context

*As an Admin, I want to add new Types of rooms, so that I can reflect on the available medical procedures in the system.*

## 2. Requirements

### Q&A
* Q1: What will be the Room Type fields to input when adding?
* A1: A room type is characterized by an internal code, a designation and an optional longer description. it also indicates if it the room type is suitable for surgeries or not.

* Q2: With the characterization of the room type, the internal code must have a format? If so, what will be the format?
* A2: Code is a text entered by the Admin. it must be 8 characters long, no spaces, only letters, numbers, and dashes ("-") are allowed. it must be unique.

* Q3: For the designation, is there any restriction (max n° of characters, unique, etc.)? If so, what restrition?
* A3: The designation must be free text, alphanumeric, 100 characters max.


### Acceptance Criteria
- Internal code must be a string 8 chars long;
- Internal code must have no spaces, only letters, numbers and dashes;
- Internal code must be unique;
- Designation must be free text, alphanumeric with 100 chars max.


## 3. Analysis

### Inputs & Outputs
* Inputs:
    - internal code
    - designation
    - description


### Domain Concepts
* Room Type: Represents the type of surgery room that can be applied.
* Surgery Room: Represents surgery rooms in the healthcare facility for operations.
* Admin:  A user role responsible for managing the system, including creating and maintaining surgery rooms.

### Rules:
* The patient’s email and phone number must be unique across all profiles in the system.


## 4. Design

### Class Diagram

* SurgeryRoom
    * RoomNumber (unique identifier)
    * Type (e.g., operating room, consultation room, ICU)
    * Capacity (maximum number of patients or staff)
    * Assigned Equipment` (list of equipment in the room)
    * Current Status (available, occupied, under maintenance)
    * Maintenance slots (the slots defined for room maintenance)

### Vista de Processo (SSD)
#### N1
![SSD_L1.png](SSD_L1.png)
#### N2
![SSD_L2.png](SSD_L2.png)
#### N3
![SSD_L3.png](SSD_L3.png)


### Tests
- Test if internal code is unique;
- Test if internal code respects size and format;
- Test if surgery room type is successfully selected;
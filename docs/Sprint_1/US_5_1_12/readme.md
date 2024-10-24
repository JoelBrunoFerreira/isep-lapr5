# US 5.1.12

## 1. Context

*As an Admin, I want to create a new staff profile, so that I can add them to the
hospital’s roster.*

## 2. Requirements

* Registration:
   * Admins create new staff user profiles.


* Data Collection:
   * Staff personal information:
      * First Name
      * Last Name
      * Full Name
      * Contact information (mail, phone)
      * Specialization
      * License number

   * Staff professional information:
      * Staff ID (generated)
      * Username
      * Role (Doctor, Nurse, Technician)
      * Availability slots

   * Access Control:
      * Ensure only admin user can perform this action.

### 3.  Customer specifications and clarifications

>* Q1 - How is the staff availablity slots?
>* A1 - The slots are in periods of 15 minutes each.

>* Q2 - How many specializations can a staff have?
>* A2 - There can only be 1 specialization per staff, it doesn't matter if it's Doctor or Nurse.

>* Q3 - What are the requirements for username and email?
>* A3 - The username shall match the user e-mail. For staff, it will be their mecanographic number associated to the DNS.

>* Q4 - What's the difference between Staff ID and License Number?
>* A4 - Staff ID is unique and it's created by the system. It follows the format (N | D | O)yyyynnnnn .
>  N stands for Nuser, D is for Doctor and O corresponds to Others. 
>  yyyy it's the recruitment year.
nnnnn is a sequencial number. (e.g N202401234)
> 
>   License Number is a unique number that is provided to the healthcare professional by it's the professional board. The Admin shall register it in the system.

### 4. Acceptance criteria
   >* **AC1:** Admins can input staff details such as first name, last name, contact information, and specialization.
   >* **AC2:** A unique staff ID is generated upon profile creation.
   >* **AC3:** The system ensures that the staff’s email and phone number are unique.
   >* **AC4:** The profile is stored securely, and access is based on role-based permissions.
   

## 5. Analysis



## 6. Design
   
### 6.1. Class Diagram
>* Staff Class:
   >* Attributes: staffID, firstName, lastName, fullName, email, phoneNumber, licenseNumber, availabilitySlots.
   >
   >* Methods:

### 6.2. SSD

Level 1: ![ssd_n1.svg](ssd_n1.svg)
Level 2: ![ssd_n2.svg](ssd_n2.svg)
Level 3: ![ssd_n3.svg](ssd_n3.svg)


## 7. Tests

- Test Case 1: Successful staff profile creation - AC1.
- Test Case 2: Warning about missing mandatory fields - AC1.
- Test Case 3: StaffID is generated when new profile is created. - AC2
- Test Case 4: Check if created StaffIDs are unique. - AC2
- Test Case 5: Attempt to create staff profile with existing email and/or phone. - AC3
- Test Case 6: Check if profiles data are encripted. - AC4
- Test Case 7: Check if profile database is displayed only by Admin role. - AC4

## 8. Observations

Ensure compliance with GDPR regarding the collection and processing of personal data during registration.
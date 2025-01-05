## Contents

- [Architecture Background](#architecture-background)
  - [Problem Background](#problem-background)
    - [System Overview](#system-overview)
    - [Context](#context)
    - [Driving Requirements](#driving-requirements)
      - [Functional Requirements](#functional-requirements)
      - [Quality Attributes](#quality-attributes)
        - [Functionality](#functionality)
        - [Usability](#usability)
        - [Reliability](#reliability)
        - [Performance](#performance)
        - [Supportability](#supportability)
        - [Design Constraints](#design-constraints)
        - [Implementation Constraints](#implementation-constraints)
        - [Interface Constraints](#interface-constraints)
        - [Physical Constraints](#physical-constraints)
  - [Solution Background](#solution-background)
    - [Architectural Approaches](#architectural-approaches)
    - [Analysis Results](#analysis-results)





# Architecture Background

## Problem Background

### System Overview

This system, a **prototype for surgical appointment and resource management**, enables hospitals and clinics to:
- Efficiently manage surgery appointments and patient records.
- Provide real-time 3D visualization of hospital resources.
- Optimize scheduling while adhering to GDPR and operational standards.

### Context

The project’s scope emphasizes:
- Integration across modules: Backoffice, Planning, GDPR, and 3D Visualization.
- A web-based platform with SPA (Single Page Application) UI for seamless user interaction.
- Support for compliance with GDPR and provisions for failover/business continuity.

---

## Driving Requirements

### Functional Requirements
1. Enable **admins** to manage healthcare professionals, patients, and operation types.
2. Allow **doctors** to submit surgery requests with relevant patient and resource details.
3. Facilitate **planners** in generating optimized surgery schedules.
4. Provide **patients** with a user-friendly portal for appointment management.

### Quality Attributes

#### Functionality
- Patient registration with strong authentication.
- GDPR-compliant data handling and audit trails.
- API-driven communication between modules.

#### Usability
- Intuitive SPA interface for a cohesive user experience.
- Role-based access control for system features.

#### Reliability
- Exception handling to prevent crashes.
- Scalable architecture with load-balancing.

#### Performance
- Ensure scheduling occurs in under **30 seconds** for acceptable response times.

#### Supportability
- Modular design with support for future mobile integration.

#### Design Constraints
- Modular structure emphasizing separation of concerns (e.g., .NET backend, MongoDB for medical records).

#### Implementation Constraints
- Integration of **Node.js** for the Patient Medical Record Module.

#### Interface Constraints
- Consistent APIs for seamless interaction between Backoffice and Planning modules.

#### Physical Constraints
- Some components require deployment in hybrid environments (e.g., on-premises and cloud infrastructure).

---

## Solution Background

### Architectural Approaches
The architecture employs:
- **Layered Architecture**: Using Onion Architecture for better maintainability.
- **SOA (Service-Oriented Architecture)**: Facilitating API reuse.
- **Client-Server**: Enabling separation of SPA frontend and backend services.
- Integration of **Prolog** for optimization logic in scheduling algorithms.

### Analysis Results
- **Onion Architecture** ensures reduced coupling between modules, enhancing testability.
- **Heuristic Scheduling** balances optimization with acceptable performance timelines.


[Home](./Home.md)
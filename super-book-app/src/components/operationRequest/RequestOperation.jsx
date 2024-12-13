import { useState, useEffect } from "react";

function RequestOperation() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [patientId, setPatientId] = useState("");
    const [doctorId, setDoctorId] = useState("");
    const [operationTypeId, setOperationTypeId] = useState(0);
    const [operationTypes, setOperationTypes] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [deadLineDate, setDeadLineDate] = useState("");
    const [priority, setPriority] = useState(1);
    const [status, setStatus] = useState(false);
    const [message, setMessage] = useState(null);

    // Fetch operation types, patients, and doctors from the API
    useEffect(() => {
        const fetchData = async () => {
            try {
                const operationTypeResponse = await fetch(`${apiBaseUrl}/operation/type`);
                const patientResponse = await fetch(`${apiBaseUrl}/patient`);
                const doctorResponse = await fetch(`${apiBaseUrl}/staff`);

                const operationTypesData = await operationTypeResponse.json();
                const patientsData = await patientResponse.json();
                const staffData = await doctorResponse.json();

                setOperationTypes(operationTypesData);
                setPatients(patientsData);
                setDoctors(staffData.filter(staff => staff.licenseNumberId.startsWith("D")));
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [apiBaseUrl]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requestBody = {
            id: 0,
            patientId,
            doctorId: parseInt(doctorId),
            operationTypeId: parseInt(operationTypeId),
            deadLineDate,
            priority: parseInt(priority),
            status: Boolean(status),
        };

        try {
            const response = await fetch(`${apiBaseUrl}/operation/request`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            });

            if (response.ok) {
                setMessage("Operation request successfully submitted!");
            } else {
                setMessage("Failed to submit operation request.");
            }
        } catch (error) {
            setMessage("An error occurred: " + error.message);
        }
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center text-secondary">Request an Operation</h1>
            {message && <div className="alert alert-info mt-3">{message}</div>}
            <form onSubmit={handleSubmit} className="mt-4">
                <div className="mb-3">
                    <label htmlFor="patientId" className="form-label">Patient ID</label>
                    <select
                        id="patientId"
                        className="form-select"
                        value={patientId}
                        onChange={(e) => setPatientId(e.target.value)}
                        required
                    >
                        <option value="" disabled>Select a patient</option>
                        {patients.map(patient => (
                            <option key={patient.medicalRecordNumber} value={patient.medicalRecordNumber}>
                                {patient.medicalRecordNumber} - {patient.firstName} {patient.lastName}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="doctorId" className="form-label">Doctor ID</label>
                    <select
                        id="doctorId"
                        className="form-select"
                        value={doctorId}
                        onChange={(e) => setDoctorId(e.target.value)}
                        required
                    >
                        <option value="" disabled>Select a doctor</option>
                        {doctors.map(doctor => (
                            <option key={doctor.staffId} value={doctor.staffId}>
                                {doctor.licenseNumberId} - {doctor.fullName}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="operationTypeId" className="form-label">Operation Type</label>
                    <select
                        id="operationTypeId"
                        className="form-select"
                        value={operationTypeId}
                        onChange={(e) => setOperationTypeId(e.target.value)}
                        required
                    >
                        <option value="" disabled>Select an operation type</option>
                        {operationTypes.map(type => (
                            <option key={type.id} value={type.id}>
                                {type.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="deadLineDate" className="form-label">Deadline Date</label>
                    <input
                        type="datetime-local"
                        id="deadLineDate"
                        className="form-control"
                        value={deadLineDate}
                        onChange={(e) => setDeadLineDate(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="priority" className="form-label">Priority</label>
                    <select
                        id="priority"
                        className="form-select"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        required
                    >
                        <option value={1}>1 (High)</option>
                        <option value={2}>2 (Medium)</option>
                        <option value={3}>3 (Low)</option>
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="status" className="form-label">Status</label>
                    <select
                        id="status"
                        className="form-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value === "true")}
                        required
                    >
                        <option value={true}>True</option>
                        <option value={false}>False</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-success me-auto">
                    Submit Request
                </button>
            </form>
        </div>
    );
}

export default RequestOperation;

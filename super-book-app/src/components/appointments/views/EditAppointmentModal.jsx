import { useEffect, useState } from "react";

function EditAppointmentModal({appointment, onClose, onSave}) {
    const [dateTime, setDateTime] = useState("");
    const [formData, setFormData] = useState({
        appointmentCode: appointment.appointmentCode,
        requestId: appointment.requestId,
        roomId: appointment.roomId,
        dateTime: appointment.dateTime,
        status: appointment.status,
    });

    useEffect(() => {
            setFormData((prev) => ({
                ...prev,
                dateTime: dateTime,
            }));
            
        }, [dateTime]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="modal d-block">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Edit Appointment</h5>
                        
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Appointment Code</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="appointmentCode"
                                    value={formData.appointmentCode}
                                    readOnly
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Room</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="roomId"
                                    value={formData.roomId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                    <label htmlFor="editDateTime" className="form-label">Date and Time</label>
                                    <input
                                        type="datetime-local"
                                        id="editDateTime"
                                        className="form-control"
                                        value={dateTime}
                                        onChange={(e) => setDateTime(e.target.value)}
                                        required
                                    />
                                </div>
                            <div className="mb-3">
                                <label className="form-label">Status</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="status"
                                    value={formData.status}
                                    readOnly
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Request</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="requestId"
                                    value={formData.requestId}
                                    readOnly
                                />
                            </div>
                            <button type="submit" className="btn btn-success me-2">Save Changes</button>
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );


}

export default EditAppointmentModal;
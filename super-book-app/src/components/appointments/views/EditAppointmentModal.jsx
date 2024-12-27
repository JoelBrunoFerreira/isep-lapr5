import { useState } from 'react';

function EditAppointmentModal({ appointment, onClose, onSave }) {
    const [formData, setFormData] = useState({
        appointmentCode: appointment.allergyCode,
        requestId: appointment.requestId,
        doctorId: appointment.doctorId,
        dateTime: appointment.dateTime,
        status: appointment.status,
    });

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
                                    name="allergyCode"
                                    value={formData.appointmentCode}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Request ID</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="designation"
                                    value={formData.requestId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Room ID</label>
                                <textarea
                                    className="form-control"
                                    name="description"
                                    rows="3"
                                    value={formData.roomId}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Date and Time</label>
                                <textarea
                                    className="form-control"
                                    name="description"
                                    rows="3"
                                    value={formData.dateTime}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Status</label>
                                <textarea
                                    className="form-control"
                                    name="description"
                                    rows="3"
                                    value={formData.doctorId}
                                    onChange={handleChange}
                                    required
                                ></textarea>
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

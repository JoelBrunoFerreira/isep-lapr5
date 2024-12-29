import { useEffect, useState } from 'react';
import { AppointmentMapper } from '../mappers/AppointmentMapper';

function AddAppointmentModal({ requestId, viewModel , onClose}) {
    const [dateTime, setDateTime] = useState("");
    const [formData, setFormData] = useState({
        appointmentCode: '',
        requestId: String(requestId),
        roomId: '',
        dateTime: dateTime,
        status: 'Scheduled',
    });

    useEffect(() => {
        setFormData((prev) => ({
            ...prev,
            dateTime: dateTime,
        }));
        if (viewModel.errorMessage || viewModel.successMessage) {
            const timeout = setTimeout(() => {
                viewModel.clearMessages();
            }, 2000);

            return () => clearTimeout(timeout);
        }
    }, [dateTime, viewModel.errorMessage, viewModel.successMessage]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dto = AppointmentMapper.toDTO(formData);
        await viewModel.addAppointment(dto);
        setFormData({ appointmentCode: '', requestId: '', roomId: '' , dateTime: '', status: ''});
        onClose();
    };

    return (
        <div className="modal d-block">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Add Appointment</h5>
                        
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
                                    onChange={handleChange}
                                    required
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
                            <button type="submit" className="btn btn-success me-2">Book Surgery</button>
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddAppointmentModal;

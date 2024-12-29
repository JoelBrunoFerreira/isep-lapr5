import { useEffect } from 'react';
import EditAppointmentModal from './EditAppointmentModal';

function ManageAppointments({viewModel}){
    useEffect(() => {
        viewModel.fetchAppointments();
    }, []);

    useEffect(() => {
        if (viewModel.errorMessage || viewModel.successMessage) {
            const timeout = setTimeout(() => {
                viewModel.clearMessages();
            }, 2000);

            return () => clearTimeout(timeout);
        }
    }, [viewModel.errorMessage, viewModel.successMessage]);

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Manage Appointments</h1>
            {viewModel.errorMessage && <div className="alert alert-danger">{viewModel.errorMessage}</div>}
            {viewModel.successMessage && <div className="alert alert-success">{viewModel.successMessage}</div>}
            <div className="row">
                {viewModel.appointments.map((appointment) => (
                    <div className="col-md-4 mb-4" key={appointment.id}>
                        <div className="card h-100 d-flex flex-column">
                            <h4 className="card-header text-primary">Room: {appointment.roomId}</h4>
                            <div className="card-body flex-grow-1">
                                <h6 className="card-subtitle mb-2"><strong>Date: </strong>{appointment.dateTime}</h6>
                                <p className="card-text"><strong>Status: </strong>{appointment.status}</p>
                            </div>
                            <div className="card-footer mt-auto d-flex justify-content-end">
                                <button
                                    className="btn btn-warning me-2"
                                    onClick={() => viewModel.openEditModal(appointment)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => viewModel.deleteAppointment(appointment.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {viewModel.editingAppointment && (
                <EditAppointmentModal
                    appointment={viewModel.editingAppointment}
                    onClose={viewModel.closeEditModal}
                    onSave={(dto) => viewModel.updateAppointment(viewModel.editingAppointment.id, dto)}
                />
            )}
        </div>
    );

}

export default ManageAppointments;
import axios from "axios";

export class AppointmentService {
    constructor(baseUrl){
        this.baseUrl = baseUrl;
    }
    
    async fetchAppointments(){
        const response = await axios.get(`${this.baseUrl}/appointments`);
        return response.data; 
    }

    async getAppointmentById(id){
        const response = await axios.get(`${this.baseUrl}/appointments/${id}`);
        return response.data;
    }

    async addAppointment(dto){
        const response = await axios.post(`${this.baseUrl}/appointments/`, dto);
        return response.data;
    }

    async updateAppointment(id, dto){
        const response = await axios.put(`${this.baseUrl}/appointments/${id}`, dto);
        return response.data;
    }

    async deleteAppointment(id){
        await axios.delete(`${this.baseUrl}/appointments/${id}`);
    }
}

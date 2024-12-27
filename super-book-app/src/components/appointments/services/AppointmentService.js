import axios from "axios";

export class AppointmentService {
    constructor(baseUrl){
        this.baseUrl = baseUrl;
    }
    
    async fetchAppointments(){
        const response = await axios.get(`${this.baseUrl}/appointments`)
        console.log('Rsesponse data:', response.data); 
    }

    async getAppointmentById(id){
        const response = await axios.get(`${this.baseUrl}/appointments/${id}`)
    }

    async addAppointment(dto){
        const response = await axios.post(`${this.baseUrl}/appointments`, dto)
    }

    async updateAppointment(id, dto){
        const response = await axios.put(`${this.baseUrl}/appointments/${id}`, dto)
    }

    async deleteAppointment(id){
        const response = await axios.delete(`${this.baseUrl}/appointments/${id}`)
    }
}

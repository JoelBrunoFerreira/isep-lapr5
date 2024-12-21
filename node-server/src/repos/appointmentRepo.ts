import { Inject, Service } from 'typedi';

import { Document, Model } from 'mongoose';

import IAppointmentRepo from '../services/IRepos/IAppointmentRepo';
import { Appointment } from '../domain/appointment';

import IAppointmentPersistence from '../dataschema/IAppointmentPersistence';
import AppointmentMap from '../mappers/AppointmentMap';

@Service()
export default class AppointmentRepo implements IAppointmentRepo {
  private models: any;

  constructor(@Inject('appointmentSchema') private appointmentSchema: Model<IAppointmentPersistence & Document>) {}

  public async create(appointment: Appointment): Promise<Appointment> {
    const persistenceAppointment = AppointmentMap.toPersistence(appointment);

    const appointmentCreated = await this.appointmentSchema.create(persistenceAppointment);

    return AppointmentMap.toDomain(appointmentCreated);
  }

  public async delete(id: string): Promise<void> {
    const appointment = await this.appointmentSchema.findByIdAndDelete(id);
    if (!appointment) {
      throw new Error('Appointment not found');
    }
  }

  public async getAll(): Promise<Appointment[]> {
    const foundAppointments = await this.appointmentSchema.find();

    const domainAppointments = await Promise.all(
      foundAppointments.map(async (rawAppointment) => AppointmentMap.toDomain(rawAppointment)),
    );

    return domainAppointments.filter((appointment) => appointment !== null);
  }

  public async getById(id: string): Promise<Appointment | null> {
    const appointment = await this.appointmentSchema.findById(id);
    if (!appointment) return null;
    return AppointmentMap.toDomain(appointment);
  }

  public async update(id: string, appointment: Partial<Appointment>): Promise<Appointment | null> {
    const persistenceAppointment = AppointmentMap.toPersistence(appointment as Appointment);
    const updatedAppointment = await this.appointmentSchema.findByIdAndUpdate(id, persistenceAppointment, { new: true });
    if (!updatedAppointment) {
      throw new Error('Appointment not found');
    }
    return AppointmentMap.toDomain(updatedAppointment);
  }
}

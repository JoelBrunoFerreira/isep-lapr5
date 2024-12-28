import { IMedicalRecordPersistence } from '../../dataschema/IMedicalRecordPersistence';

export default interface IMedicalRecordRepo {
  getAll(): Promise<IMedicalRecordPersistence[]>;
  getById(id: string): Promise<IMedicalRecordPersistence | null>;
  findByPatientId(patientId: string): Promise<IMedicalRecordPersistence | null>;
  create(medicalRecord: IMedicalRecordPersistence): Promise<IMedicalRecordPersistence>;
  update(id: string, medicalRecord: Partial<IMedicalRecordPersistence>): Promise<IMedicalRecordPersistence | null>;
  delete(id: string): Promise<void>;
  search(query: string): Promise<IMedicalRecordPersistence[]>;
  findByMedicalConditionId(medicalConditionId: string): Promise<IMedicalRecordPersistence[]>;
}

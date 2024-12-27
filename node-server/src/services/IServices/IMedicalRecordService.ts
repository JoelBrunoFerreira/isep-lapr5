import { Result } from "../../core/logic/Result";
import IMedicalRecordDTO from "../../dto/IMedicalRecordDTO";

export default interface IMedicalRecordService {
  getMedicalRecords(): Promise<Result<IMedicalRecordDTO[]>>;
  getMedicalRecordById(id: string): Promise<Result<IMedicalRecordDTO>>;
  getMedicalRecordByPatientId(patientId: string): Promise<Result<IMedicalRecordDTO>>;
  createMedicalRecord(medicalRecordDTO: IMedicalRecordDTO): Promise<Result<IMedicalRecordDTO>>;
  updateMedicalRecord(id: string, medicalRecordDTO: Partial<IMedicalRecordDTO>): Promise<Result<IMedicalRecordDTO>>;
  deleteMedicalRecord(id: string): Promise<Result<void>>;
  searchMedicalRecords(query: string): Promise<Result<IMedicalRecordDTO[]>>;
  findByMedicalCondition(conditionId: string): Promise<Result<IMedicalRecordDTO[]>>;
}

import { IMedicalConditionPersistence } from '../../dataschema/IMedicalConditionPersistence';
import { MedicalCondition } from '../../domain/medicalCondition';

export default interface IMedicalConditionRepo {
  getAll(): Promise<MedicalCondition[]>;
  getById(id: string): Promise<MedicalCondition | null>;
  create(medicalCondition: MedicalCondition): Promise<MedicalCondition>;
  update(id: string, medicalCondition: Partial<MedicalCondition>): Promise<MedicalCondition | null>;
  delete(id: string): Promise<void>;
  search(query: string): Promise<IMedicalConditionPersistence[]>;
}

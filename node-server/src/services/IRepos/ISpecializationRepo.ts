import { ISpecializationPersistence } from "../../dataschema/ISpecializationPersistence";
import {Specialization} from "../../domain/specialization";

export default interface ISpecializationRepo {
  getAll(): Promise<Specialization[]>;
  getById(id: string): Promise<Specialization | null>;
  create(specialization: Specialization): Promise<Specialization>;
  update(id: string, specialization: Partial<Specialization>): Promise<Specialization | null>;
  delete(id: string): Promise<void>;
  findByCode(code: string): Promise<Specialization | null>;
  search(query: string): Promise<Specialization[]>;
}

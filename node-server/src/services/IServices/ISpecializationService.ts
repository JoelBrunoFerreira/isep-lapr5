import { Result } from "../../core/logic/Result";
import ISpecializationDTO from "../../dto/ISpecializationDTO";

export default interface ISpecializationService {
  getSpecializations(): Promise<Result<ISpecializationDTO[]>>;
  getSpecializationById(id: string): Promise<Result<ISpecializationDTO>>;
  createSpecialization(specializationDTO: ISpecializationDTO): Promise<Result<ISpecializationDTO>>;
  updateSpecialization(id: string, specializationDTO: Partial<ISpecializationDTO>): Promise<Result<ISpecializationDTO>>;
  deleteSpecialization(id: string): Promise<Result<void>>;
  getSpecializationByCode(code: string): Promise<Result<ISpecializationDTO>>;
  searchSpecializations(query: string): Promise<Result<ISpecializationDTO[]>>;
}

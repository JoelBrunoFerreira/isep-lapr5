import { Service, Inject } from 'typedi';
import ISpecializationDTO from '../dto/ISpecializationDTO';
import ISpecializationRepo from './IRepos/ISpecializationRepo';
import ISpecializationService from './IServices/ISpecializationService';
import { Result } from '../core/logic/Result';
import SpecializationMap from '../mappers/SpecializationMap';

@Service()
export default class SpecializationService implements ISpecializationService {
  constructor(
    @Inject('SpecializationRepo') private specializationRepo: ISpecializationRepo
  ) {}

  public async getSpecializations(): Promise<Result<ISpecializationDTO[]>> {
    const specializations = await this.specializationRepo.getAll();
    return Result.ok(specializations.map(SpecializationMap.toDTO));
  }

  public async getSpecializationById(id: string): Promise<Result<ISpecializationDTO>> {
    const specialization = await this.specializationRepo.getById(id);
    if (!specialization) {
      return Result.fail('Specialization not found');
    }
    return Result.ok(SpecializationMap.toDTO(specialization));
  }

  public async createSpecialization(specializationDTO: ISpecializationDTO): Promise<Result<ISpecializationDTO>> {
    const specialization = await SpecializationMap.toDomain(specializationDTO);
    const createdSpecialization = await this.specializationRepo.create(specialization);
    return Result.ok(SpecializationMap.toDTO(createdSpecialization));
  }

  public async updateSpecialization(id: string, specializationDTO: Partial<ISpecializationDTO>): Promise<Result<ISpecializationDTO>> {
    const domainSpecialization = await SpecializationMap.toDomain(specializationDTO);
    const updatedSpecialization = await this.specializationRepo.update(id, domainSpecialization);
    if (!updatedSpecialization) {
      return Result.fail('Specialization not found');
    }
    return Result.ok(SpecializationMap.toDTO(updatedSpecialization));
  }

  public async deleteSpecialization(id: string): Promise<Result<void>> {
    const specialization = await this.specializationRepo.getById(id);
    if (!specialization) {
      return Result.fail('Specialization not found');
    }
    await this.specializationRepo.delete(id);
    return Result.ok();
  }

  public async getSpecializationByCode(code: string): Promise<Result<ISpecializationDTO>> {
    try {
      const specialization = await this.specializationRepo.findByCode(code);
      if (!specialization) {
        return Result.fail('Specialization not found.');
      }
      return Result.ok(SpecializationMap.toDTO(specialization));
    } catch (error) {
      console.error('Error getting specialization by code:', error);
      return Result.fail('Failed to get specialization');
    }
  }

  public async searchSpecializations(query: string): Promise<Result<ISpecializationDTO[]>> {
    const specializations = await this.specializationRepo.search(query);
    return Result.ok(specializations.map(SpecializationMap.toDTO));
  }
  
}

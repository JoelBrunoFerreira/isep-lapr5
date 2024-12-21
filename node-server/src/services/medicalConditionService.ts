import { Service, Inject } from 'typedi';
import IMedicalConditionDTO from '../dto/IMedicalConditionDTO';
import IMedicalConditionRepo from './IRepos/IMedicalConditionRepo';
import IMedicalConditionService from './IServices/IMedicalConditionService';
import { Result } from '../core/logic/Result';
import MedicalConditionMap from '../mappers/MedicalConditionMap';

@Service()
export default class MedicalConditionService implements IMedicalConditionService {
  constructor(
    @Inject('MedicalConditionRepo') private medicalConditionRepo: IMedicalConditionRepo
  ) { }

  public async getMedicalConditions(): Promise<Result<(IMedicalConditionDTO & { id: string })[]>> {
    try {
      const medicalConditions = await this.medicalConditionRepo.getAll();

      const medicalConditionDTOs = await Promise.all(
        medicalConditions.map((medicalCondition) => MedicalConditionMap.toDTO(medicalCondition))
      );

      return Result.ok(medicalConditionDTOs);
    } catch (error) {
      console.error('Error fetching medical conditions:', error);
      return Result.fail<(IMedicalConditionDTO & { id: string })[]>('Failed to fetch medical conditions.');
    }
  }

  public async getMedicalConditionById(id: string): Promise<Result<IMedicalConditionDTO>> {
    const medicalCondition = await this.medicalConditionRepo.getById(id);
    const result = MedicalConditionMap.toDTO(medicalCondition);
    if (!medicalCondition) {
      return Result.fail('MedicalCondition not found');
    }
    return Result.ok(result);
  }

  public async createMedicalCondition(medicalConditionDTO: IMedicalConditionDTO): Promise<Result<IMedicalConditionDTO>> {
    try {
      const medicalCondition = MedicalConditionMap.toDomain(medicalConditionDTO);
      const newMedicalCondition = await this.medicalConditionRepo.create(medicalCondition);
      if (!newMedicalCondition) {
        return Result.fail<IMedicalConditionDTO>('Failed to create medical condition.');
      }
      const medicalConditionResponse = MedicalConditionMap.toDTO(newMedicalCondition);
      return Result.ok(medicalConditionResponse);
    } catch (error) {
      console.error('Error creating medical condition:', error);
      return Result.fail<IMedicalConditionDTO>('An unexpected error occurred.');
    }
  }

  public async updateMedicalCondition(
    id: string,
    medicalConditionDTO: Partial<IMedicalConditionDTO>
  ): Promise<Result<IMedicalConditionDTO>> {
    try {
      const medicalCondition = MedicalConditionMap.toDomain(medicalConditionDTO, id);
      const updatedMedicalCondition = await this.medicalConditionRepo.update(id, medicalCondition);
      if (!updatedMedicalCondition) {
        console.error('MCS: Failed to update medical condition in repository:', { id, medicalCondition });
        return Result.fail<IMedicalConditionDTO>('Medical condition not found or update failed.');
      }
      const medicalConditionResponse = MedicalConditionMap.toDTO(updatedMedicalCondition);
      if (!medicalConditionResponse) {
        console.error('MCS: Failed to map updated domain model to DTO:', updatedMedicalCondition);
        return Result.fail<IMedicalConditionDTO>('Failed to map updated medical condition to DTO.');
      }
      return Result.ok(medicalConditionResponse);
    } catch (error) {
      console.error('Error updating medical condition:', error);
      return Result.fail<IMedicalConditionDTO>('An unexpected error occurred while updating the medical condition.');
    }
  }

  public async deleteMedicalCondition(id: string): Promise<Result<void>> {
    const medicalCondition = await this.medicalConditionRepo.getById(id);
    if (!medicalCondition) {
      return Result.fail('MedicalCondition not found');
    }
    await this.medicalConditionRepo.delete(id);
    return Result.ok();
  }

  public async searchMedicalConditions(query: string): Promise<Result<IMedicalConditionDTO[]>> {
    const medicalConditions = await this.medicalConditionRepo.search(query);
    return Result.ok(medicalConditions.map(MedicalConditionMap.toDTO));
  }
}

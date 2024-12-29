import MedicalConditionService from '../../src/services/medicalConditionService';
import IMedicalConditionRepo from '../../src/services/IRepos/IMedicalConditionRepo';
import { Result } from '../../src/core/logic/Result';
import { MedicalCondition } from '../../src/domain/medicalCondition';

// Mock repository
const mockRepo: jest.Mocked<IMedicalConditionRepo> = {
  getAll: jest.fn(),
  getById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  search: jest.fn(),
};

describe('MedicalConditionService', () => {
  let service: MedicalConditionService;

  beforeEach(() => {
    service = new MedicalConditionService(mockRepo);
    jest.clearAllMocks();
  });

  describe('getMedicalConditions', () => {
    it('should return a list of medical conditions', async () => {
      const mockData = [
        new MedicalCondition({
          medicalConditionCode: 'A00',
          designation: 'Cholera',
          description: 'An infectious disease',
          symptoms: 'Severe diarrhea',
        }),
      ];
      mockRepo.getAll.mockResolvedValue(mockData);

      const result = await service.getMedicalConditions();

      expect(result.isSuccess).toBe(true);
      expect(result.getValue()).toHaveLength(1);
      expect(mockRepo.getAll).toHaveBeenCalledTimes(1);
    });

    it('should handle errors gracefully', async () => {
      mockRepo.getAll.mockRejectedValue(new Error('Database error'));

      const result = await service.getMedicalConditions();

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe('Failed to fetch medical conditions.');
    });
  });

  describe('getMedicalConditionById', () => {
    it('should return a medical condition by ID', async () => {
      const mockData = new MedicalCondition({
        medicalConditionCode: 'A00',
        designation: 'Cholera',
        description: 'An infectious disease',
        symptoms: 'Severe diarrhea',
      });
      mockRepo.getById.mockResolvedValue(mockData);

      const result = await service.getMedicalConditionById('123');

      expect(result.isSuccess).toBe(true);
      expect(result.getValue().designation).toBe('Cholera');
      expect(mockRepo.getById).toHaveBeenCalledWith('123');
    });
  });

  describe('createMedicalCondition', () => {
    it('should create a new medical condition', async () => {
      const mockDTO = {
        medicalConditionCode: 'A00',
        designation: 'Cholera',
        description: 'An infectious disease',
        symptoms: 'Severe diarrhea',
      };
      const mockData = new MedicalCondition(mockDTO);

      mockRepo.create.mockResolvedValue(mockData);

      const result = await service.createMedicalCondition(mockDTO);

      expect(result.isSuccess).toBe(true);
      expect(result.getValue().designation).toBe('Cholera');
      expect(mockRepo.create).toHaveBeenCalledTimes(1);
    });

    it('should return an error if update fails', async () => {
      mockRepo.update.mockResolvedValue(null);

      const mockDTO = {
        medicalConditionCode: 'A00',
        designation: 'Cholera Updated',
      };
      const result = await service.updateMedicalCondition('123', mockDTO);

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe('Medical condition not found or update failed.');
    });
  });

  describe('deleteMedicalCondition', () => {
    it('should delete a medical condition', async () => {
      mockRepo.getById.mockResolvedValue(new MedicalCondition({
        medicalConditionCode: 'A00',
        designation: 'Cholera',
      }));
      mockRepo.delete.mockResolvedValue();

      const result = await service.deleteMedicalCondition('123');

      expect(result.isSuccess).toBe(true);
      expect(mockRepo.delete).toHaveBeenCalledWith('123');
    });

    it('should return an error if medical condition is not found', async () => {
      mockRepo.getById.mockResolvedValue(null);

      const result = await service.deleteMedicalCondition('123');

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe('MedicalCondition not found');
    });
  });
});

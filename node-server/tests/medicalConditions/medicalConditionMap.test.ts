import { MedicalCondition } from '../../src/domain/medicalCondition';
import MedicalConditionMap from '../../src/mappers/MedicalConditionMap';
import { UniqueEntityID } from '../../src/core/domain/UniqueEntityID';

describe('MedicalConditionMap', () => {
  const validProps = {
    medicalConditionCode: 'A00.1',
    designation: 'Cholera',
    description: 'An infectious disease causing severe diarrhea.',
    symptoms: 'Severe diarrhea, dehydration',
  };

  describe('toDTO()', () => {
    it('should correctly map a domain object to a DTO', () => {
      const domainObject = MedicalCondition.create(validProps, new UniqueEntityID('123')).getValue();
      const dto = MedicalConditionMap.toDTO(domainObject);

      expect(dto).toEqual({
        id: '123',
        medicalConditionCode: validProps.medicalConditionCode,
        designation: validProps.designation,
        description: validProps.description,
        symptoms: validProps.symptoms,
      });
    });
  });

  describe('toDomain()', () => {
    it('should correctly map raw persistence data to a domain object', () => {
      const raw = {
        _id: '123',
        medicalConditionCode: validProps.medicalConditionCode,
        designation: validProps.designation,
        description: validProps.description,
        symptoms: validProps.symptoms,
      };

      const domainObject = MedicalConditionMap.toDomain(raw);

      expect(domainObject.id.toString()).toBe(raw._id);
      expect(domainObject.medicalConditionCode).toBe(raw.medicalConditionCode);
      expect(domainObject.designation).toBe(raw.designation);
      expect(domainObject.description).toBe(raw.description);
      expect(domainObject.symptoms).toBe(raw.symptoms);
    });

    it('should return null if raw data is invalid', () => {
      const invalidRaw = { invalidField: 'Invalid' };

      const result = MedicalConditionMap.toDomain(invalidRaw);

      expect(result).toBeNull();
    });
  });

  describe('toPersistence()', () => {
    it('should correctly map a domain object to persistence data', () => {
      const domainObject = MedicalCondition.create(validProps, new UniqueEntityID('123')).getValue();
      const persistenceData = MedicalConditionMap.toPersistence(domainObject);

      expect(persistenceData).toEqual({
        medicalConditionCode: validProps.medicalConditionCode,
        designation: validProps.designation,
        description: validProps.description,
        symptoms: validProps.symptoms,
      });
    });
  });
});

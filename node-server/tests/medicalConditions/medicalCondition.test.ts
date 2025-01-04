import { MedicalCondition } from '../../src/domain/medicalCondition';
import { Result } from '../../src/core/logic/Result';
import { UniqueEntityID } from '../../src/core/domain/UniqueEntityID';

// Test constants
const validProps = {
  medicalConditionCode: 'A00.1',
  designation: 'Cholera',
  description: 'An infectious disease causing severe diarrhea.',
  symptoms: 'Severe diarrhea, dehydration',
};

describe('MedicalCondition Domain Class', () => {
  describe('create()', () => {
    it('should create a valid MedicalCondition when properties are valid', () => {
      const result = MedicalCondition.create(validProps);

      expect(result.isSuccess).toBe(true);
      const medicalCondition = result.getValue();
      expect(medicalCondition.medicalConditionCode).toBe(validProps.medicalConditionCode);
      expect(medicalCondition.designation).toBe(validProps.designation);
      expect(medicalCondition.description).toBe(validProps.description);
      expect(medicalCondition.symptoms).toBe(validProps.symptoms);
    });

    it('should fail if medicalConditionCode is invalid', () => {
      const props = { ...validProps, medicalConditionCode: 'INVALID_CODE' };
      const result = MedicalCondition.create(props);

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe('Invalid ICD-11 code format.');
    });

    it('should fail if designation exceeds maximum length', () => {
      const props = { ...validProps, designation: 'A'.repeat(101) };
      const result = MedicalCondition.create(props);

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe(`Designation exceeds maximum length of 100 characters.`);
    });

    it('should fail if description exceeds maximum length', () => {
      const props = { ...validProps, description: 'A'.repeat(2049) };
      const result = MedicalCondition.create(props);

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe(`Description exceeds maximum length of 2048 characters.`);
    });

    it('should fail if symptoms exceed maximum length', () => {
      const props = { ...validProps, symptoms: 'A'.repeat(2049) };
      const result = MedicalCondition.create(props);

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe(`Symptoms exceeds maximum length of 2048 characters.`);
    });

    it('should fail if any required property is null or undefined', () => {
      const props = { ...validProps, designation: null };
      const result = MedicalCondition.create(props);

      expect(result.isFailure).toBe(true);
      expect(result.error).toBe('designation is null or undefined');
    });
  });

  describe('Property accessors', () => {
    it('should return correct property values', () => {
      const id = new UniqueEntityID('123');
      const result = MedicalCondition.create(validProps, id);

      expect(result.isSuccess).toBe(true);
      const medicalCondition = result.getValue();

      expect(medicalCondition.id.equals(id)).toBe(true);
      expect(medicalCondition.medicalConditionCode).toBe(validProps.medicalConditionCode);
      expect(medicalCondition.designation).toBe(validProps.designation);
      expect(medicalCondition.description).toBe(validProps.description);
      expect(medicalCondition.symptoms).toBe(validProps.symptoms);
    });
  });
});

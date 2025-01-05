import sinon from 'sinon';
import MedicalConditionMap from '../../src/mappers/MedicalConditionMap';
import { MedicalCondition } from '../../src/domain/medicalCondition';

describe('Medical Condition Mapper', function () {
  afterEach(() => {
    sinon.restore(); // Restore Sinon spies/stubs/mocks after each test
  });

  it('should map a domain object to DTO', function () {
    // Arrange
    const medicalCondition = MedicalCondition.create({
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    }).getValue();

    const toDTOSpy = sinon.spy(MedicalConditionMap, 'toDTO');

    // Act
    const dto = MedicalConditionMap.toDTO(medicalCondition);

    // Assert
    sinon.assert.calledOnce(toDTOSpy); // Verify `toDTO` was called once
    sinon.assert.calledWith(toDTOSpy, medicalCondition); // Verify it was called with the correct argument
    sinon.assert.match(dto, {
      id: medicalCondition.id.toString(),
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    }); // Assert the resulting object
  });

  it('should map raw data to domain object', function () {
    // Arrange
    const raw = {
      _id: '12345',
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    };

    const toDomainSpy = sinon.spy(MedicalConditionMap, 'toDomain');

    // Act
    const domain = MedicalConditionMap.toDomain(raw);

    // Assert
    sinon.assert.calledOnce(toDomainSpy); // Verify `toDomain` was called once
    sinon.assert.calledWith(toDomainSpy, raw); // Verify it was called with the correct argument
    sinon.assert.match(domain, {
      medicalConditionCode: raw.medicalConditionCode,
      designation: raw.designation,
      description: raw.description,
      symptoms: raw.symptoms,
    }); // Assert the resulting domain object
  });

  it('should map a domain object to persistence format', function () {
    // Arrange
    const medicalCondition = MedicalCondition.create({
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    }).getValue();

    const toPersistenceSpy = sinon.spy(MedicalConditionMap, 'toPersistence');

    // Act
    const persistence = MedicalConditionMap.toPersistence(medicalCondition);

    // Assert
    sinon.assert.calledOnce(toPersistenceSpy); // Verify `toPersistence` was called once
    sinon.assert.calledWith(toPersistenceSpy, medicalCondition); // Verify it was called with the correct argument
    sinon.assert.match(persistence, {
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    }); // Assert the resulting persistence format
  });
});

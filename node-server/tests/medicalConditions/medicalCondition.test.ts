import { MedicalCondition } from '../../src/domain/medicalCondition';
import { Result } from '../../src/core/logic/Result';
import sinon from 'sinon';

describe('Medical Condition', function () {
  afterEach(() => {
    sinon.restore(); // Restore original methods after each test
  });

  it('should create a valid medical condition', function () {
    // Arrange
    const props = {
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    };

    const resultSpy = sinon.spy(Result, 'ok');

    // Act
    const result = MedicalCondition.create(props);

    // Assert
    sinon.assert.calledOnce(resultSpy); // Verify Result.ok was called once
    sinon.assert.match(result.isSuccess, true); // Assert success
    const medicalCondition = result.getValue();
    sinon.assert.match(medicalCondition.medicalConditionCode, props.medicalConditionCode);
    sinon.assert.match(medicalCondition.designation, props.designation);
    sinon.assert.match(medicalCondition.description, props.description);
    sinon.assert.match(medicalCondition.symptoms, props.symptoms);
  });

  it('should fail if the ICD-11 code is invalid', function () {
    // Arrange
    const props = {
      medicalConditionCode: 'InvalidCode',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    };

    const resultSpy = sinon.spy(Result, 'fail');

    // Act
    const result = MedicalCondition.create(props);

    // Assert
    sinon.assert.calledOnce(resultSpy); // Verify Result.fail was called once
    sinon.assert.match(result.isFailure, true);
    sinon.assert.match(result.error, 'Invalid ICD-11 code format.');
  });

  it('should fail if designation exceeds max length', function () {
    // Arrange
    const props = {
      medicalConditionCode: 'A12.3',
      designation: 'A'.repeat(101), // Exceeds MAX_DESIGNATION_LENGTH
      description: 'A common viral infection.',
      symptoms: 'Cough, fever, fatigue.',
    };

    const resultSpy = sinon.spy(Result, 'fail');

    // Act
    const result = MedicalCondition.create(props);

    // Assert
    sinon.assert.calledOnce(resultSpy); // Verify Result.fail was called once
    sinon.assert.match(result.isFailure, true);
    sinon.assert.match(
      result.error,
      'Designation exceeds maximum length of 100 characters.'
    );
  });

  it('should fail if description exceeds max length', function () {
    // Arrange
    const props = {
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A'.repeat(2049), // Exceeds MAX_DESCRIPTION_LENGTH
      symptoms: 'Cough, fever, fatigue.',
    };

    const resultSpy = sinon.spy(Result, 'fail');

    // Act
    const result = MedicalCondition.create(props);

    // Assert
    sinon.assert.calledOnce(resultSpy); // Verify Result.fail was called once
    sinon.assert.match(result.isFailure, true);
    sinon.assert.match(
      result.error,
      'Description exceeds maximum length of 2048 characters.'
    );
  });

  it('should fail if symptoms exceed max length', function () {
    // Arrange
    const props = {
      medicalConditionCode: 'A12.3',
      designation: 'Flu',
      description: 'A common viral infection.',
      symptoms: 'A'.repeat(2049), // Exceeds MAX_SYMPTOMS_LENGTH
    };

    const resultSpy = sinon.spy(Result, 'fail');

    // Act
    const result = MedicalCondition.create(props);

    // Assert
    sinon.assert.calledOnce(resultSpy); // Verify Result.fail was called once
    sinon.assert.match(result.isFailure, true);
    sinon.assert.match(
      result.error,
      'Symptoms exceeds maximum length of 2048 characters.'
    );
  });
});

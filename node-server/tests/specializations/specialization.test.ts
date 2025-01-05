import { Specialization } from '../../src/domain/specialization';
import { Result } from '../../src/core/logic/Result';
import sinon from 'sinon';

describe('Specialization', function () {
  afterEach(() => {
    sinon.restore(); // Restore original methods after each test
  });

  it('should create a valid specialization', function () {
    // Arrange
    const props = {
      specializationCode: 'CARD',
      designation: 'Cardiology',
      description: 'Medical specialty dealing with heart disorders.',
    };

    const resultSpy = sinon.spy(Result, 'ok');

    // Act
    const result = Specialization.create(props);

    // Assert
    sinon.assert.calledOnce(resultSpy); // Verify Result.ok was called once
    sinon.assert.match(result.isSuccess, true); // Assert success
    const specialization = result.getValue();
    sinon.assert.match(specialization.specializationCode, props.specializationCode);
    sinon.assert.match(specialization.designation, props.designation);
    sinon.assert.match(specialization.description, props.description);
  });

  it('should fail if the specialization code is invalid (empty)', function () {
    // Arrange
    const props = {
      specializationCode: '',
      designation: 'Cardiology',
      description: 'Medical specialty dealing with heart disorders.',
    };

    const resultSpy = sinon.spy(Result, 'fail');

    // Act
    const result = Specialization.create(props);

    // Assert
    sinon.assert.calledOnce(resultSpy); // Verify Result.fail was called once
    sinon.assert.match(result.isFailure, true);
    sinon.assert.match(result.error, 'Empty specialization code.');
  });
});

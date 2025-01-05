import sinon from 'sinon';
import SpecializationMap from '../../src/mappers/SpecializationMap';
import { Specialization } from '../../src/domain/specialization';

describe('SpecializationMap', function () {
  afterEach(() => {
    sinon.restore(); // Restore Sinon spies/stubs/mocks after each test
  });

  it('should map a domain object to DTO', function () {
    // Arrange
    const specialization = Specialization.create({
      specializationCode: 'CARD',
      designation: 'Cardiology',
      description: 'Heart and blood vessel diseases.',
    }).getValue();

    const toDTOSpy = sinon.spy(SpecializationMap, 'toDTO');

    // Act
    const dto = SpecializationMap.toDTO(specialization);

    // Assert
    sinon.assert.calledOnce(toDTOSpy); // Verify `toDTO` was called once
    sinon.assert.calledWith(toDTOSpy, specialization); // Verify it was called with the correct argument
    sinon.assert.match(dto, {
      _id: specialization.id.toString(),
      specializationCode: 'CARD',
      designation: 'Cardiology',
      description: 'Heart and blood vessel diseases.',
    }); // Assert the resulting object
  });

  it('should map raw data to domain object', function () {
    // Arrange
    const raw = {
      _id: '12345',
      specializationCode: 'CARD',
      designation: 'Cardiology',
      description: 'Heart and blood vessel diseases.',
    };

    const toDomainSpy = sinon.spy(SpecializationMap, 'toDomain');

    // Act
    const domain = SpecializationMap.toDomain(raw);

    // Assert
    sinon.assert.calledOnce(toDomainSpy); // Verify `toDomain` was called once
    sinon.assert.calledWith(toDomainSpy, raw); // Verify it was called with the correct argument
    sinon.assert.match(domain, {
      specializationCode: raw.specializationCode,
      designation: raw.designation,
      description: raw.description,
    }); // Assert the resulting domain object
  });

  it('should map a domain object to persistence format', function () {
    // Arrange
    const specialization = Specialization.create({
      specializationCode: 'CARD',
      designation: 'Cardiology',
      description: 'Heart and blood vessel diseases.',
    }).getValue();

    const toPersistenceSpy = sinon.spy(SpecializationMap, 'toPersistence');

    // Act
    const persistence = SpecializationMap.toPersistence(specialization);

    // Assert
    sinon.assert.calledOnce(toPersistenceSpy); // Verify `toPersistence` was called once
    sinon.assert.calledWith(toPersistenceSpy, specialization); // Verify it was called with the correct argument
    sinon.assert.match(persistence, {
      specializationCode: 'CARD',
      designation: 'Cardiology',
      description: 'Heart and blood vessel diseases.',
    }); // Assert the resulting persistence format
  });
});
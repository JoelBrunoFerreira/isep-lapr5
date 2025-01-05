import 'reflect-metadata';
import * as sinon from 'sinon';
import { Response, Request, NextFunction } from 'express';
import { Container } from 'typedi';
import MedicalRecordController from '../../src/controllers/medicalRecordController';
import IMedicalRecordService from '../../src/services/IServices/IMedicalRecordService';
import IMedicalRecordDTO from '../../src/dto/IMedicalRecordDTO';
import IAllergyDTO from '../../src/dto/IAllergyDTO';
import IMedicalConditionDTO from '../../src/dto/IMedicalConditionDTO';
import { Result } from '../../src/core/logic/Result';
import MedicalRecordService from '../../src/services/medicalRecordService';
import  MedicalRecordRepo from '../../src/repos/medicalRecordRepo'; // Assuming this is the correct path

describe('MedicalRecordController', function () {
  const sandbox = sinon.createSandbox();

  beforeEach(function () {
    // Reset Container to ensure clean state before each test
    Container.reset();

    // Mocking the medicalRecordRepo
    const mockRepo = sinon.createStubInstance(MedicalRecordRepo);

    // Setting the repo mock into the container for injection into the service
    Container.set(MedicalRecordRepo, mockRepo);

    // Create an instance of MedicalRecordService with the mocked repo
    const medicalRecordServiceInstance = new MedicalRecordService(mockRepo);

    // Setting the service into the container for injection into the controller
    Container.set(MedicalRecordService, medicalRecordServiceInstance);
  });

  afterEach(function () {
    sandbox.restore(); // Clean up after each test
  });

  it('getMedicalRecords: should return list of medical records', async function () {
    // Arrange
    const req: Partial<Request> = {};
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: NextFunction = sinon.stub();

    const medicalRecordServiceInstance = Container.get(MedicalRecordService);

    const mockMedicalCondition: IMedicalConditionDTO = {
      medicalConditionCode: "MC001",
      designation: "Flu",
      description: "Seasonal flu",
    };

    const mockAllergy: IAllergyDTO = {
      allergyCode: "AL001",
      designation: "Peanuts",
      description: "Severe allergic reaction",
    };

    sinon.stub(medicalRecordServiceInstance, "getMedicalRecords").returns(Result.ok<IMedicalRecordDTO[]>([{
      patientId: "12345",
      medicalConditions: [mockMedicalCondition],
      allergies: [mockAllergy],
      notes: "Patient recovering well."
    }]));

    const ctrl = new MedicalRecordController(medicalRecordServiceInstance as IMedicalRecordService);

    // Act
    await ctrl.getMedicalRecords(<Request>req, <Response>res, next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match([{
      patientId: "12345",
      medicalConditions: [mockMedicalCondition],
      allergies: [mockAllergy],
      notes: "Patient recovering well."
    }]));
  });

  it('getMedicalRecordById: should return a medical record by ID', async function () {
    // Arrange
    const req: Partial<Request> = { params: { id: "1" } };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: NextFunction = sinon.stub();

    const medicalRecordServiceInstance = Container.get(MedicalRecordService);

    const mockMedicalCondition: IMedicalConditionDTO = {
      medicalConditionCode: "MC001",
      designation: "Flu",
      description: "Seasonal flu",
    };

    const mockAllergy: IAllergyDTO = {
      allergyCode: "AL001",
      designation: "Peanuts",
      description: "Severe allergic reaction",
    };

    sinon.stub(medicalRecordServiceInstance, "getMedicalRecordById").returns(Result.ok<IMedicalRecordDTO>({
      patientId: "12345",
      medicalConditions: [mockMedicalCondition],
      allergies: [mockAllergy],
      notes: "Patient recovering well."
    }));

    const ctrl = new MedicalRecordController(medicalRecordServiceInstance as IMedicalRecordService);

    // Act
    await ctrl.getMedicalRecordById(<Request>req, <Response>res, next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      patientId: "12345",
      medicalConditions: [mockMedicalCondition],
      allergies: [mockAllergy],
      notes: "Patient recovering well."
    }));
  });

  it('createMedicalRecord: should create a new medical record', async function () {
    // Arrange
    const body = {
      patientId: "12345",
      medicalConditions: [{
        medicalConditionCode: "MC001",
        designation: "Flu",
        description: "Seasonal flu"
      }],
      allergies: [{
        allergyCode: "AL001",
        designation: "Peanuts",
        description: "Severe allergic reaction"
      }],
      notes: "Patient recovering well."
    };
    const req: Partial<Request> = { body };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: NextFunction = sinon.stub();

    const medicalRecordServiceInstance = Container.get(MedicalRecordService);

    sinon.stub(medicalRecordServiceInstance, "createMedicalRecord").returns(Result.ok<IMedicalRecordDTO>({
      patientId: "12345",
      medicalConditions: body.medicalConditions,
      allergies: body.allergies,
      notes: "Patient recovering well."
    }));

    const ctrl = new MedicalRecordController(medicalRecordServiceInstance as IMedicalRecordService);

    // Act
    await ctrl.createMedicalRecord(<Request>req, <Response>res, next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      patientId: "12345",
      medicalConditions: body.medicalConditions,
      allergies: body.allergies,
      notes: "Patient recovering well."
    }));
  });

  it('updateMedicalRecord: should update an existing medical record', async function () {
    // Arrange
    const body = {
      medicalConditions: [{
        medicalConditionCode: "MC002",
        designation: "Cold",
        description: "Common cold"
      }],
      allergies: [{
        allergyCode: "AL002",
        designation: "Dust",
        description: "Mild allergic reaction"
      }],
      notes: "Patient stable."
    };
    const req: Partial<Request> = { params: { id: "1" }, body };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: NextFunction = sinon.stub();

    const medicalRecordServiceInstance = Container.get(MedicalRecordService);

    sinon.stub(medicalRecordServiceInstance, "updateMedicalRecord").returns(Result.ok<IMedicalRecordDTO>({
      patientId: "12345",
      medicalConditions: body.medicalConditions,
      allergies: body.allergies,
      notes: "Patient stable."
    }));

    const ctrl = new MedicalRecordController(medicalRecordServiceInstance as IMedicalRecordService);

    // Act
    await ctrl.updateMedicalRecord(<Request>req, <Response>res, next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      patientId: "12345",
      medicalConditions: body.medicalConditions,
      allergies: body.allergies,
      notes: "Patient stable."
    }));
  });

  it('deleteMedicalRecord: should delete an existing medical record', async function () {
    // Arrange
    const req: Partial<Request> = { params: { id: "1" } };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: NextFunction = sinon.stub();

    const medicalRecordServiceInstance = Container.get(MedicalRecordService);
    sinon.stub(medicalRecordServiceInstance, "deleteMedicalRecord").returns(Result.ok<void>());

    const ctrl = new MedicalRecordController(medicalRecordServiceInstance as IMedicalRecordService);

    // Act
    await ctrl.deleteMedicalRecord(<Request>req, <Response>res, next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({ message: "Medical record deleted!" }));
  });
});

import 'reflect-metadata';

import * as sinon from 'sinon';
import { Response, Request, NextFunction } from 'express';
import { Container } from 'typedi';
import { Result } from '../../src/core/logic/Result';
import IMedicalConditionService from '../../src/services/IServices/IMedicalConditionService';
import MedicalConditionController from '../../src/controllers/medicalConditionController';
import IMedicalConditionDTO from '../../src/dto/IMedicalConditionDTO';

describe('medical condition controller', function () {
  const sandbox = sinon.createSandbox();

  beforeEach(async function () {
    Container.reset();

    // Mock repository
    const medicalConditionRepoClass = require('../../src/repos/medicalConditionRepo').default;
    const medicalConditionRepoInstance = sinon.createStubInstance(medicalConditionRepoClass);
    Container.set('MedicalConditionRepo', medicalConditionRepoInstance);

    // Mock service
    const medicalConditionServiceClass = require('../../src/services/medicalConditionService').default;
    const medicalConditionServiceInstance = new medicalConditionServiceClass(medicalConditionRepoInstance);
    Container.set('MedicalConditionService', medicalConditionServiceInstance);
  });

  afterEach(function () {
    sandbox.restore();
  });

  it('getMedicalConditions: returns list of medical conditions', async function () {
    // Arrange
    const req: Partial<Request> = {};
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: Partial<NextFunction> = () => {};

    const medicalConditionServiceInstance = Container.get('MedicalConditionService');
    sinon.stub(medicalConditionServiceInstance, 'getMedicalConditions').returns(Result.ok<IMedicalConditionDTO[]>([
      { _id: '1', medicalConditionCode: 'MC1', designation: 'Asthma', description: 'A respiratory condition' },
    ]));

    const ctrl = new MedicalConditionController(medicalConditionServiceInstance as IMedicalConditionService);

    // Act
    await ctrl.getMedicalConditions(req as Request, res as Response, next as NextFunction);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match.array.deepEquals([
      { _id: '1', medicalConditionCode: 'MC1', designation: 'Asthma', description: 'A respiratory condition' },
    ]));
  });

  it('getMedicalConditionById: returns a single medical condition by ID', async function () {
    // Arrange
    const req: Partial<Request> = { params: { id: '1' } };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: Partial<NextFunction> = () => {};

    const medicalConditionServiceInstance = Container.get('MedicalConditionService');
    sinon.stub(medicalConditionServiceInstance, 'getMedicalConditionById').returns(Result.ok<IMedicalConditionDTO>(
      { _id: '1', medicalConditionCode: 'MC1', designation: 'Asthma', description: 'A respiratory condition' },
    ));

    const ctrl = new MedicalConditionController(medicalConditionServiceInstance as IMedicalConditionService);

    // Act
    await ctrl.getMedicalConditionById(req as Request, res as Response, next as NextFunction);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: '1', medicalConditionCode: 'MC1', designation: 'Asthma', description: 'A respiratory condition',
    }));
  });

  it('createMedicalCondition: creates a new medical condition', async function () {
    // Arrange
    const body = { medicalConditionCode: 'MC2', designation: 'Diabetes', description: 'A metabolic disorder' };
    const req: Partial<Request> = { body };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: Partial<NextFunction> = () => {};

    const medicalConditionServiceInstance = Container.get('MedicalConditionService');
    sinon.stub(medicalConditionServiceInstance, 'createMedicalCondition').returns(Result.ok<IMedicalConditionDTO>(
      { _id: '2', medicalConditionCode: 'MC2', designation: 'Diabetes', description: 'A metabolic disorder' },
    ));

    const ctrl = new MedicalConditionController(medicalConditionServiceInstance as IMedicalConditionService);

    // Act
    await ctrl.createMedicalCondition(req as Request, res as Response, next as NextFunction);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: '2', medicalConditionCode: 'MC2', designation: 'Diabetes', description: 'A metabolic disorder',
    }));
  });

  it('updateMedicalCondition: updates an existing medical condition', async function () {
    // Arrange
    const body = { designation: 'Updated Diabetes', description: 'Updated description' };
    const req: Partial<Request> = { params: { id: '2' }, body };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: Partial<NextFunction> = () => {};

    const medicalConditionServiceInstance = Container.get('MedicalConditionService');
    sinon.stub(medicalConditionServiceInstance, 'updateMedicalCondition').returns(Result.ok<IMedicalConditionDTO>(
      { _id: '2', medicalConditionCode: 'MC2', designation: 'Updated Diabetes', description: 'Updated description' },
    ));

    const ctrl = new MedicalConditionController(medicalConditionServiceInstance as IMedicalConditionService);

    // Act
    await ctrl.updateMedicalCondition(req as Request, res as Response, next as NextFunction);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: '2', medicalConditionCode: 'MC2', designation: 'Updated Diabetes', description: 'Updated description',
    }));
  });

  it('deleteMedicalCondition: deletes a medical condition', async function () {
    // Arrange
    const req: Partial<Request> = { params: { id: '2' } };
    const res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    const next: Partial<NextFunction> = () => {};

    const medicalConditionServiceInstance = Container.get('MedicalConditionService');
    sinon.stub(medicalConditionServiceInstance, 'deleteMedicalCondition').returns(Result.ok<void>());

    const ctrl = new MedicalConditionController(medicalConditionServiceInstance as IMedicalConditionService);

    // Act
    await ctrl.deleteMedicalCondition(req as Request, res as Response, next as NextFunction);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({ message: 'Medical condition deleted!' }));
  });
});

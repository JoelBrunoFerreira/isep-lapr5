import 'reflect-metadata';

import * as sinon from 'sinon';
import { Response, Request, NextFunction } from 'express';
import { Container } from 'typedi';
import { Result } from '../../src/core/logic/Result';
import ISpecializationService from "../../src/services/IServices/ISpecializationService";
import SpecializationController from "../../src/controllers/specializationController";
import ISpecializationDTO from '../../src/dto/ISpecializationDTO';

describe('specialization controller', function () {
  const sandbox = sinon.createSandbox();

  beforeEach(async function() {
    Container.reset();
    let specializationSchemaInstance = require("../../src/persistence/schemas/specializationSchema").default;
    Container.set("specializationSchema", specializationSchemaInstance);

    let specializationRepoClass = require("../../src/repos/specializationRepo").default;
    let specializationRepoInstance = Container.get(specializationRepoClass);
    Container.set("SpecializationRepo", specializationRepoInstance);

    let specializationServiceClass = require("../../src/services/specializationService").default;
    let specializationServiceInstance = Container.get(specializationServiceClass);
    Container.set("SpecializationService", specializationServiceInstance);
  });

  afterEach(function() {
    sandbox.restore();
  });

  it('getSpecializations: returns list of specializations', async function () {
    // Arrange
    let req: Partial<Request> = {};
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let specializationServiceInstance = Container.get("SpecializationService");
    sinon.stub(specializationServiceInstance, "getSpecializations").returns(Result.ok<ISpecializationDTO[]>([
      { _id: "1", specializationCode: "SP001", designation: "Cardiology", description: "Heart deseases" }
    ]));

    const ctrl = new SpecializationController(specializationServiceInstance as ISpecializationService);

    // Act
    await ctrl.getSpecialization(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match([
      {  _id: "1", specializationCode: "SP001", designation: "Cardiology", description: "Heart deseases"  }
    ]));
  });

  it('getSpecializationById: returns a single specialization by ID', async function () {
    // Arrange
    let req: Partial<Request> = { params: { id: "1" } };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let specializationServiceInstance = Container.get("SpecializationService");
    sinon.stub(specializationServiceInstance, "getSpecializationById").returns(Result.ok<ISpecializationDTO>(
      {  _id: "1", specializationCode: "SP001", designation: "Cardiology", description: "Heart deseases" }
    ));

    const ctrl = new SpecializationController(specializationServiceInstance as ISpecializationService);

    // Act
    await ctrl.getSpecializationById(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "1", specializationCode: "SP001", designation: "Cardiology", description: "Heart deseases"
    }));
  });

  it('createSpecialization: creates a new specialization', async function () {
    // Arrange
    let body = {  specializationCode: "SP002", designation: "Neurology", description: "Brain deseases"  };
    let req: Partial<Request> = { body };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let specializationServiceInstance = Container.get("SpecializationService");
    sinon.stub(specializationServiceInstance, "createSpecialization").returns(Result.ok<ISpecializationDTO>(
      { _id: "2", specializationCode: "SP002", designation: "Neurology", description: "Brain deseases"}
    ));

    const ctrl = new SpecializationController(specializationServiceInstance as ISpecializationService);

    // Act
    await ctrl.createSpecialization(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "2", specializationCode: "SP002", designation: "Neurology", description: "Brain deseases"
    }));
  });

  it('updateSpecialization: updates an existing specialization', async function () {
    // Arrange
    let body = { designation: "Updated Neurology", description: "Updated description" };
    let req: Partial<Request> = { params: { id: "2" }, body };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let specializationServiceInstance = Container.get("SpecializationService");
    sinon.stub(specializationServiceInstance, "updateSpecialization").returns(Result.ok<ISpecializationDTO>(
      { _id: "2", specializationCode: "SP002", designation: "Updated Neurology", description: "Updated description" }
    ));

    const ctrl = new SpecializationController(specializationServiceInstance as ISpecializationService);

    // Act
    await ctrl.updateSpecialization(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "2", specializationCode: "SP002", designation: "Updated Neurology", description: "Updated description"
    }));
  });

  it('deleteSpecialization: deletes a specialization', async function () {
    // Arrange
    let req: Partial<Request> = { params: { id: "2" } };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let specializationServiceInstance = Container.get("SpecializationService");
    sinon.stub(specializationServiceInstance, "deleteSpecialization").returns(Result.ok<void>());

    const ctrl = new SpecializationController(specializationServiceInstance as ISpecializationService);

    // Act
    await ctrl.deleteSpecialization(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({ message: "Specialization deleted!" }));
  });
});

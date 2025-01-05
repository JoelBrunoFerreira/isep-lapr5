import 'reflect-metadata';

import * as sinon from 'sinon';
import { Response, Request, NextFunction } from 'express';
import { Container } from 'typedi';
import { Result } from '../../src/core/logic/Result';
import IAllergyService from "../../src/services/IServices/IAllergyService";
import AllergyController from "../../src/controllers/allergyController";
import IAllergyDTO from '../../src/dto/IAllergyDTO';

describe('allergy controller', function () {
  const sandbox = sinon.createSandbox();

  beforeEach(async function() {
    Container.reset();
    let allergySchemaInstance = require("../../src/persistence/schemas/allergySchema").default;
    Container.set("allergySchema", allergySchemaInstance);

    let allergyRepoClass = require("../../src/repos/allergyRepo").default;
    let allergyRepoInstance = Container.get(allergyRepoClass);
    Container.set("AllergyRepo", allergyRepoInstance);

    let allergyServiceClass = require("../../src/services/allergyService").default;
    let allergyServiceInstance = Container.get(allergyServiceClass);
    Container.set("AllergyService", allergyServiceInstance);
  });

  afterEach(function() {
    sandbox.restore();
  });

  it('getAllergies: returns list of allergies', async function () {
    // Arrange
    let req: Partial<Request> = {};
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let allergyServiceInstance = Container.get("AllergyService");
    sinon.stub(allergyServiceInstance, "getAllergies").returns(Result.ok<IAllergyDTO[]>([
      { _id: "1", allergyCode: "AC001", designation: "Pollen", description: "Common allergy" }
    ]));

    const ctrl = new AllergyController(allergyServiceInstance as IAllergyService);

    // Act
    await ctrl.getAllergies(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match([
      { _id: "1", allergyCode: "AC001", designation: "Pollen", description: "Common allergy" }
    ]));
  });

  it('getAllergyById: returns a single allergy by ID', async function () {
    // Arrange
    let req: Partial<Request> = { params: { id: "1" } };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let allergyServiceInstance = Container.get("AllergyService");
    sinon.stub(allergyServiceInstance, "getAllergyById").returns(Result.ok<IAllergyDTO>(
      { _id: "1", allergyCode: "AC001", designation: "Pollen", description: "Common allergy" }
    ));

    const ctrl = new AllergyController(allergyServiceInstance as IAllergyService);

    // Act
    await ctrl.getAllergyById(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "1", allergyCode: "AC001", designation: "Pollen", description: "Common allergy"
    }));
  });

  it('createAllergy: creates a new allergy', async function () {
    // Arrange
    let body = { allergyCode: "AC002", designation: "Dust", description: "Dust allergy" };
    let req: Partial<Request> = { body };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let allergyServiceInstance = Container.get("AllergyService");
    sinon.stub(allergyServiceInstance, "createAllergy").returns(Result.ok<IAllergyDTO>(
      { _id: "2", allergyCode: "AC002", designation: "Dust", description: "Dust allergy" }
    ));

    const ctrl = new AllergyController(allergyServiceInstance as IAllergyService);

    // Act
    await ctrl.createAllergy(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "2", allergyCode: "AC002", designation: "Dust", description: "Dust allergy"
    }));
  });

  it('updateAllergy: updates an existing allergy', async function () {
    // Arrange
    let body = { designation: "Updated Dust Allergy", description: "Updated description" };
    let req: Partial<Request> = { params: { id: "2" }, body };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let allergyServiceInstance = Container.get("AllergyService");
    sinon.stub(allergyServiceInstance, "updateAllergy").returns(Result.ok<IAllergyDTO>(
      { _id: "2", allergyCode: "AC002", designation: "Updated Dust Allergy", description: "Updated description" }
    ));

    const ctrl = new AllergyController(allergyServiceInstance as IAllergyService);

    // Act
    await ctrl.updateAllergy(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "2", allergyCode: "AC002", designation: "Updated Dust Allergy", description: "Updated description"
    }));
  });

  it('deleteAllergy: deletes an allergy', async function () {
    // Arrange
    let req: Partial<Request> = { params: { id: "2" } };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let allergyServiceInstance = Container.get("AllergyService");
    sinon.stub(allergyServiceInstance, "deleteAllergy").returns(Result.ok<void>());

    const ctrl = new AllergyController(allergyServiceInstance as IAllergyService);

    // Act
    await ctrl.deleteAllergy(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({ message: "Allergy deleted!" }));
  });
});

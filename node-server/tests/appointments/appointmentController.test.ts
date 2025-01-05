import 'reflect-metadata';

import * as sinon from 'sinon';
import { Response, Request, NextFunction } from 'express';
import { Container } from 'typedi';
import { Result } from '../../src/core/logic/Result';
import IAppointmentService from "../../src/services/IServices/IAppointmentService";
import AppointmentController from "../../src/controllers/appointmentController";
import IAppointmentDto from '../../src/dto/IAppointmentDto';

describe('appointment controller', function () {
  const sandbox = sinon.createSandbox();

  beforeEach(async function () {
    Container.reset();
    let appointmentSchemaInstance = require("../../src/persistence/schemas/appointmentSchema").default;
    Container.set("appointmentSchema", appointmentSchemaInstance);

    let appointmentRepoClass = require("../../src/repos/appointmentRepo").default;
    let appointmentRepoInstance = Container.get(appointmentRepoClass);
    Container.set("AppointmentRepo", appointmentRepoInstance);

    let appointmentServiceClass = require("../../src/services/appointmentService").default;
    let appointmentServiceInstance = Container.get(appointmentServiceClass);
    Container.set("AppointmentService", appointmentServiceInstance);
  });

  afterEach(function () {
    sandbox.restore();
  });

  it('getAppointments: returns list of appointments', async function () {
    // Arrange
    let req: Partial<Request> = {};
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let appointmentServiceInstance = Container.get("AppointmentService");
    sinon.stub(appointmentServiceInstance, "getAppointments").returns(Result.ok<IAppointmentDto[]>([
      { _id: "1", appointmentCode: "AP001", requestId: "REQ001", roomId: "ROOM001", dateTime: "2023-12-01T10:00:00Z", status: "Scheduled" }
    ]));

    const ctrl = new AppointmentController(appointmentServiceInstance as IAppointmentService);

    // Act
    await ctrl.getAppointments(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match([
      { _id: "1", appointmentCode: "AP001", requestId: "REQ001", roomId: "ROOM001", dateTime: "2023-12-01T10:00:00Z", status: "Scheduled" }
    ]));
  });

  it('getAppointmentById: returns a single appointment by ID', async function () {
    // Arrange
    let req: Partial<Request> = { params: { id: "1" } };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let appointmentServiceInstance = Container.get("AppointmentService");
    sinon.stub(appointmentServiceInstance, "getAppointmentById").returns(Result.ok<IAppointmentDto>(
      { _id: "1", appointmentCode: "AP001", requestId: "REQ001", roomId: "ROOM001", dateTime: "2023-12-01T10:00:00Z", status: "Scheduled" }
    ));

    const ctrl = new AppointmentController(appointmentServiceInstance as IAppointmentService);

    // Act
    await ctrl.getAppointmentById(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "1", appointmentCode: "AP001", requestId: "REQ001", roomId: "ROOM001", dateTime: "2023-12-01T10:00:00Z", status: "Scheduled"
    }));
  });

  it('createAppointment: creates a new appointment', async function () {
    // Arrange
    let body = { appointmentCode: "AP002", requestId: "REQ002", roomId: "ROOM002", dateTime: "2023-12-01T11:00:00Z", status: "Scheduled" };
    let req: Partial<Request> = { body };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let appointmentServiceInstance = Container.get("AppointmentService");
    sinon.stub(appointmentServiceInstance, "createAppointment").returns(Result.ok<IAppointmentDto>(
      { _id: "2", appointmentCode: "AP002", requestId: "REQ002", roomId: "ROOM002", dateTime: "2023-12-01T11:00:00Z", status: "Scheduled" }
    ));

    const ctrl = new AppointmentController(appointmentServiceInstance as IAppointmentService);

    // Act
    await ctrl.createAppointment(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "2", appointmentCode: "AP002", requestId: "REQ002", roomId: "ROOM002", dateTime: "2023-12-01T11:00:00Z", status: "Scheduled"
    }));
  });

  it('updateAppointment: updates an existing appointment', async function () {
    // Arrange
    let body = { status: "Completed" };
    let req: Partial<Request> = { params: { id: "2" }, body };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let appointmentServiceInstance = Container.get("AppointmentService");
    sinon.stub(appointmentServiceInstance, "updateAppointment").returns(Result.ok<IAppointmentDto>(
      { _id: "2", appointmentCode: "AP002", requestId: "REQ002", roomId: "ROOM002", dateTime: "2023-12-01T11:00:00Z", status: "Completed" }
    ));

    const ctrl = new AppointmentController(appointmentServiceInstance as IAppointmentService);

    // Act
    await ctrl.updateAppointment(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({
      _id: "2", appointmentCode: "AP002", requestId: "REQ002", roomId: "ROOM002", dateTime: "2023-12-01T11:00:00Z", status: "Completed"
    }));
  });

  it('deleteAppointment: deletes an appointment', async function () {
    // Arrange
    let req: Partial<Request> = { params: { id: "2" } };
    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };
    let next: Partial<NextFunction> = () => {};

    let appointmentServiceInstance = Container.get("AppointmentService");
    sinon.stub(appointmentServiceInstance, "deleteAppointment").returns(Result.ok<void>());

    const ctrl = new AppointmentController(appointmentServiceInstance as IAppointmentService);

    // Act
    await ctrl.deleteAppointment(<Request>req, <Response>res, <NextFunction>next);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match({ message: "Appointment deleted!" }));
  });
});

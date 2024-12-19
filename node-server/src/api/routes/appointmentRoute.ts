import { Router } from 'express';

import config from '../../../config';
import { Container } from 'typedi';
import IAppointmentController from '../../controllers/IControllers/IAppointmentController';
import { celebrate, Joi } from 'celebrate';

const route = Router();

export default (app: Router) => {
  app.use('/appointments', route);

  const ctrl = Container.get(config.controllers.appointment.name) as IAppointmentController;

  route.get('/', (req, res, next) => ctrl.getAppointments(req, res, next));

  route.get(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.getAppointmentById(req, res, next),
  );

  route.delete(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.deleteAppointment(req, res, next),
  );

  route.post(
    '/',
    celebrate({
      body: Joi.object({
        appointmentCode: Joi.string().required(),
        requestId: Joi.string().required(),
        roomId: Joi.string().required(),
        dateTime: Joi.string().required(),
        status: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.createAppointment(req, res, next),
  );

  route.put(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
      body: Joi.object({
        appointmentCode: Joi.string().required(),
        requestId: Joi.string().required(),
        roomId: Joi.string().required(),
        dateTime: Joi.string().required(),
        status: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.updateAppointment(req, res, next),
  );
}

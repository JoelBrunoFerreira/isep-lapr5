import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';

import { Container } from 'typedi';
import ISpecializationController from '../../controllers/IControllers/ISpecializationController';

import config from '../../../config';

const route = Router();

export default (app: Router) => {
  app.use('/specializations', route)

  const ctrl = Container.get(config.controllers.specialization.name) as ISpecializationController;

  route.get(
    '/',
    (req, res, next) => ctrl.getSpecialization(req, res, next),
  );

  route.get(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.getSpecializationById(req, res, next),
  );

  route.post(
    '/',
    celebrate({
      body: Joi.object({
        specializationCode: Joi.string().required(),
        designation: Joi.string().required(),
        description: Joi.string().optional(),
      }),
    }),
    (req, res, next) => ctrl.createSpecialization(req, res, next),
  );

  route.put(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
      body: Joi.object({
        specializationCode: Joi.string().required(),
        designation: Joi.string().required(),
        description: Joi.string().optional(),
      }),
    }),
    (req, res, next) => ctrl.updateSpecialization(req, res, next),
  );

  route.delete(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.deleteSpecialization(req, res, next),
  );

    route.get(
      '/code/:code',
      celebrate({
        params: Joi.object({
          code: Joi.string().required()
        })
      }),
      (req, res, next) => ctrl.getSpecializationByCode(req, res, next)
    );
}

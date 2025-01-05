import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import { Container } from 'typedi';
import config from '../../../config';
import IMedicalRecordController from '../../controllers/IControllers/IMedicalRecordController';

const route = Router();

export default (app: Router) => {
  app.use('/medicalRecord', route)

  const ctrl = Container.get(config.controllers.medicalRecord.name) as IMedicalRecordController;

  route.get(
    '/',
    (req, res, next) => ctrl.getMedicalRecords(req, res, next),
  );

  route.get(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.getMedicalRecordById(req, res, next),
  );

  route.post(
    '/',
    celebrate({
      body: Joi.object({
        patientId: Joi.string().required(),
        medicalConditions: Joi.array().items(Joi.string()),
        allergies: Joi.array().items(Joi.string()),
        notes: Joi.string(),
      }),
    }),
    (req, res, next) => ctrl.createMedicalRecord(req, res, next),
  );

  route.put(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
      body: Joi.object({
        medicalConditions: Joi.array().items(Joi.string()).optional(),
        allergies: Joi.array().items(Joi.string()).optional(),
        patientId: Joi.number().optional(),
        notes: Joi.string().optional()
      }),
    }),
    (req, res, next) => ctrl.updateMedicalRecord(req, res, next)
  );

  route.delete(
    '/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.deleteMedicalRecord(req, res, next),
  );

  route.get(
    '/search',
    celebrate({
      query: Joi.object({
        query: Joi.string().required()
      })
    }),
    (req, res, next) => ctrl.searchMedicalRecords(req, res, next)
  );

  route.get(
    '/condition/:conditionId',
    celebrate({
      params: Joi.object({
        conditionId: Joi.string().required()
      })
    }),
    (req, res, next) => ctrl.findByMedicalCondition(req, res, next)
  );

  route.get(
    '/patient/:patientId',
    celebrate({
      params: Joi.object({
        patientId: Joi.string().required()
      })
    }),
    (req, res, next) => ctrl.getMedicalRecordByPatientId(req, res, next)
  );

  route.get(
    '/download/patient/:id',
    celebrate({
      params: Joi.object({
        id: Joi.string().required(),
      }),
    }),
    (req, res, next) => ctrl.downloadMedicalRecordAsZip(req, res, next)
  );
}

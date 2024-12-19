import expressLoader from './express';
import dependencyInjectorLoader from './dependencyInjector';
import mongooseLoader from './mongoose';
import Logger from './logger';

import config from '../../config';

export default async ({ expressApp }) => {
  const mongoConnection = await mongooseLoader();
  Logger.info('✌️ DB loaded and connected!');

  // Schemas
  const userSchema = {
    name: 'userSchema',
    schema: '../persistence/schemas/userSchema',
  };

  const roleSchema = {
    name: 'roleSchema',
    schema: '../persistence/schemas/roleSchema',
  };

  const allergySchema = {
    name: 'allergySchema',
    schema: '../persistence/schemas/allergySchema',
  };

  const medicalConditionSchema = {
    name: 'medicalConditionSchema',
    schema: '../persistence/schemas/medicalConditionSchema.ts'
  };

  const appointmentSchema = {
    name: 'appointmentSchema',
    schema: '../persistence/schemas/appointmentSchema',
  };

  // Controllers
  const roleController = {
    name: config.controllers.role.name,
    path: config.controllers.role.path,
  };

  const allergyController = {
    name: config.controllers.allergy.name,
    path: config.controllers.allergy.path,
  };

  const medicalConditionController = {
    name: config.controllers.medicalCondition.name,
    path: config.controllers.medicalCondition.path,
  };

  const appointmentController = {
    name: config.controllers.appointment.name,
    path: config.controllers.appointment.path,
  };

  // Repositories
  const roleRepo = {
    name: config.repos.role.name,
    path: config.repos.role.path,
  };

  const userRepo = {
    name: config.repos.user.name,
    path: config.repos.user.path,
  };

  const allergyRepo = {
    name: config.repos.allergy.name,
    path: config.repos.allergy.path,
  };

  const medicalConditionRepo = {
    name: config.repos.medicalCondition.name,
    path: config.repos.medicalCondition.path,
  };

  const appointmentRepo = {
    name: config.repos.appointment.name,
    path: config.repos.appointment.path,
  };

  // Services
  const roleService = {
    name: config.services.role.name,
    path: config.services.role.path,
  };

  const allergyService = {
    name: config.services.allergy.name,
    path: config.services.allergy.path,
  };

  const medicalConditionService = {
    name: config.services.medicalCondition.name,
    path: config.services.medicalCondition.path,
  };

  const appointmentService = {
    name: config.services.appointment.name,
    path: config.services.appointment.path,
  };

  // Dependency Injector
  dependencyInjectorLoader({
    mongoConnection,
    schemas: [
      userSchema,
      roleSchema,
      allergySchema,
      medicalConditionSchema,
      appointmentSchema,
    ],
    controllers: [
      roleController,
      allergyController,
      medicalConditionController,
      appointmentController,
    ],
    repos: [
      roleRepo,
      userRepo,
      allergyRepo,
      medicalConditionRepo,
      appointmentRepo,
    ],
    services: [
      roleService,
      allergyService,
      medicalConditionService,
      appointmentService,
    ],
  });
  Logger.info('✌️ Schemas, Controllers, Repositories, Services, etc. loaded');

  // Express Loader
  expressLoader({ app: expressApp });
  Logger.info('✌️ Express loaded');
};

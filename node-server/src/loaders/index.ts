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
      appointmentSchema,
    ],
    controllers: [
      roleController,
      allergyController,
      appointmentController,
    ],
    repos: [
      roleRepo,
      userRepo,
      allergyRepo,
      appointmentRepo,
    ],
    services: [
      roleService,
      allergyService,
      appointmentService,
    ],
  });
  Logger.info('✌️ Schemas, Controllers, Repositories, Services, etc. loaded');

  // Express Loader
  expressLoader({ app: expressApp });
  Logger.info('✌️ Express loaded');
};

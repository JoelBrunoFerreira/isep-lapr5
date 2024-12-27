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

  const specializationSchema = {
    name: 'specializationSchema',
    schema: '../persistence/schemas/specializationSchema',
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

  const specializationController = {
    name: config.controllers.specialization.name,
    path: config.controllers.specialization.path,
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

  const specializationRepo = {
    name: config.repos.specialization.name,
    path: config.repos.specialization.path,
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

  const specializationService = {
    name: config.services.specialization.name,
    path: config.services.specialization.path,
  };

  // Dependency Injector
  dependencyInjectorLoader({
    mongoConnection,
    schemas: [
      userSchema,
      roleSchema,
      allergySchema,
      specializationSchema,
    ],
    controllers: [
      roleController,
      allergyController,
      specializationController,
    ],
    repos: [
      roleRepo,
      userRepo,
      allergyRepo,
      specializationRepo,
    ],
    services: [
      roleService,
      allergyService,
      specializationService,
    ],
  });
  Logger.info('✌️ Schemas, Controllers, Repositories, Services, etc. loaded');

  // Express Loader
  expressLoader({ app: expressApp });
  Logger.info('✌️ Express loaded');
};

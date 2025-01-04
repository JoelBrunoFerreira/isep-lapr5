import { Request, Response, NextFunction } from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import ISpecializationController from "./IControllers/ISpecializationController";
import ISpecializationService from '../services/IServices/ISpecializationService';
import ISpecializationDTO from '../dto/ISpecializationDTO';

@Service()
export default class SpecializationController implements ISpecializationController {
  constructor(
    @Inject(config.services.specialization.name) private specializationServiceInstance: ISpecializationService
  ) { }

  public async getSpecialization(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.specializationServiceInstance.getSpecializations();
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async getSpecializationById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await this.specializationServiceInstance.getSpecializationById(id);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async createSpecialization(req: Request, res: Response, next: NextFunction) {
    try {
      const specializationDTO = req.body as ISpecializationDTO;
      const result = await this.specializationServiceInstance.createSpecialization(specializationDTO);
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(201).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async updateSpecialization(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const specializationDTO = req.body as Partial<ISpecializationDTO>;
      const result = await this.specializationServiceInstance.updateSpecialization(id, specializationDTO);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async deleteSpecialization(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await this.specializationServiceInstance.deleteSpecialization(id);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json({ message: "Specialization deleted!" });
    } catch (error) {
      return next(error);
    }
  }

  public async getSpecializationByCode(req: Request, res: Response, next: NextFunction) {
    try {
      const { code } = req.params;
      const result = await this.specializationServiceInstance.getSpecializationByCode(code);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async searchSpecializations(req: Request, res: Response, next: NextFunction) {
    try {
      const { query } = req.query;
      const result = await this.specializationServiceInstance.searchSpecializations(query as string);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }



}

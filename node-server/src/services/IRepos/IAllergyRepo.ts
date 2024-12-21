import {Allergy} from "../../domain/allergy";

export default interface IAllergyRepo {
  getAll(): Promise<Allergy[]>;
  getById(id: string): Promise<Allergy | null>;
  create(allergy: Allergy): Promise<Allergy>;
  update(id: string, allergy: Partial<Allergy>): Promise<Allergy | null>;
  delete(id: string): Promise<void>;
}

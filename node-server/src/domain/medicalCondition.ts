import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Guard } from "../core/logic/Guard";
import { Result } from "../core/logic/Result";
import { MedicalConditionId } from "./medicalConditionId";

const icd11Regex = /^[A-Z0-9]{1,4}(\.[0-9A-Z]{1,4})?$/;
const MAX_DESIGNATION_LENGTH = 100;
const MAX_DESCRIPTION_LENGTH = 2048;
const MAX_SYMPTOMS_LENGTH = 2048;

interface MedicalConditionProps {
  medicalConditionCode: string;
  designation: string;
  description?: string;
  symptoms?: string;
}

export class MedicalCondition extends AggregateRoot<MedicalConditionProps> {
  get id(): UniqueEntityID {
    return this._id;
  }
  get medicalConditionId(): MedicalConditionId {
    return MedicalConditionId.caller(this.id);
  }

  get medicalConditionCode(): string {
    return this.props.medicalConditionCode;
  }
  get designation(): string {
    return this.props.designation;
  }
  get description(): string {
    return this.props.description;
  }
  get symptoms(): string {
    return this.props.symptoms;
  }


  private constructor(props: MedicalConditionProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: MedicalConditionProps, id?: UniqueEntityID): Result<MedicalCondition> {

    const guardedProps = [
      { argument: props.medicalConditionCode, argumentName: 'medicalConditionCode' },
      { argument: props.designation, argumentName: 'designation' },
      { argument: props.description, argumentName: 'description' },
      { argument: props.symptoms, argumentName: 'symptoms' }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      return Result.fail<MedicalCondition>(guardResult.message);
    }

    if (!icd11Regex.test(props.medicalConditionCode)) {
      return Result.fail<MedicalCondition>('Invalid ICD-11 code format.');
    }
    if (props.designation.length > MAX_DESIGNATION_LENGTH) {
      return Result.fail<MedicalCondition>(`Designation exceeds maximum length of ${MAX_DESIGNATION_LENGTH} characters.`);
    }
    if (props.description && props.description.length > MAX_DESCRIPTION_LENGTH) {
      return Result.fail<MedicalCondition>(`Description exceeds maximum length of ${MAX_DESCRIPTION_LENGTH} characters.`);
    }
    if (props.symptoms && props.symptoms.length > MAX_SYMPTOMS_LENGTH) {
      return Result.fail<MedicalCondition>(`Symptoms exceeds maximum length of ${MAX_SYMPTOMS_LENGTH} characters.`);
    }

    const medicalCondition = new MedicalCondition({
      ...props
    }, id);

    return Result.ok<MedicalCondition>(medicalCondition);

  }
}

import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Guard } from "../core/logic/Guard";
import { Result } from "../core/logic/Result";
import { MedicalRecordId } from "./medicalRecordId";

interface MedicalRecordProps {
  patientId: string;
  medicalConditions?: UniqueEntityID[];
  allergies?: UniqueEntityID[];
  notes?: string;
}

export class MedicalRecord extends AggregateRoot<MedicalRecordProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get medicalRecordId(): MedicalRecordId {
    return MedicalRecordId.caller(this.id);
  }

  get patientId(): string {
    return this.props.patientId;
  }

  get medicalConditions(): UniqueEntityID[] {
    return this.props.medicalConditions;
  }
  get allergies(): UniqueEntityID[] {
    return this.props.allergies;
  }

  get notes(): string {
    return this.props.notes;
  }

  private constructor(props: MedicalRecordProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: MedicalRecordProps, id?: UniqueEntityID): Result<MedicalRecord> {
    const guardedProps = [
      { argument: props.patientId, argumentName: 'patientId' },
      { argument: props.medicalConditions, argumentName: 'medicalConditions' },
      { argument: props.allergies, argumentName: 'allergies'},
      { argument: props.notes, argumentName: 'notes'}
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      return Result.fail<MedicalRecord>(guardResult.message)
    }
    else {
      const medicalRecord = new MedicalRecord({
        ...props
      }, id);

      return Result.ok<MedicalRecord>(medicalRecord);
    }
  }
}

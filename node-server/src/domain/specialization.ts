import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Guard } from "../core/logic/Guard";
import { Result } from "../core/logic/Result";

interface SpecializationProps {
  specializationCode: string;
  designation: string;
  description?: string;
  
}

export class Specialization extends AggregateRoot<SpecializationProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get specializationCode(): string {
    return this.props.specializationCode;
  }

  get designation(): string {
    return this.props.designation;
  }

  get description(): string {
    return this.props.description;
  }

  set designation(value: string) {
    this.props.designation = value;
  }

  private constructor(props: SpecializationProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: SpecializationProps, id?: UniqueEntityID): Result<Specialization> {

    const guardedProps = [
      { argument: props.specializationCode, argumentName: 'specializationCode' },
      { argument: props.designation, argumentName: 'designation' },
     // { argument: props.description, argumentName: 'description' },
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      return Result.fail<Specialization>(guardResult.message)
    }
    else {
      const specialization = new Specialization({
        ...props
      }, id);

      return Result.ok<Specialization>(specialization);
    }
  }
}

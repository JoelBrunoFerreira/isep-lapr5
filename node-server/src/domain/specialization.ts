import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Guard } from "../core/logic/Guard";
import { Result } from "../core/logic/Result";

interface SpecializationProps {
  specialization: string;
  
}

export class Specialization extends AggregateRoot<SpecializationProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get specialization(): string {
    return this.props.specialization;
  }

 set specialization(value: string) {
    this.props.specialization = value;
  }

  private constructor(props: SpecializationProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: SpecializationProps, id?: UniqueEntityID): Result<Specialization> {

    const guardedProps = [
      { argument: props.specialization, argumentName: 'specialization' },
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

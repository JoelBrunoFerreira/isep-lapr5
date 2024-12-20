export default interface IMedicalConditionDTO {
  _id?: string;
  medicalConditionCode: string;
  designation: string;
  description?: string;
  symptoms?: string;
}

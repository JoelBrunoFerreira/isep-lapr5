import { Router } from 'express';
import auth from './routes/userRoute';
import user from './routes/userRoute';
import role from './routes/roleRoute';
import allergy from './routes/allergyRoute';
import medicalCondition from './routes/medicalConditionRoute';
import medicalRecord from './routes/medicalRecordRoute';
import specialization from './routes/specializationRoute';
import appointment from './routes/appointmentRoute';

export default () => {
	const app = Router();

	auth(app);
	user(app);
	role(app);
    allergy(app);
	specialization(app);
    medicalCondition(app);
    medicalRecord(app);
  appointment(app);
	return app
}

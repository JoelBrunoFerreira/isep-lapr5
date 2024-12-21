import MedicalConditionsView from "./MedicalConditionsView";
import MedicalConditionsViewModel from "../viewModels/MedicalConditionsViewModel.js";

const ManageMedicalConditionsView = () => {
    const vm = new MedicalConditionsViewModel();
    return <MedicalConditionsView vm={vm} />;
};

export default ManageMedicalConditionsView;
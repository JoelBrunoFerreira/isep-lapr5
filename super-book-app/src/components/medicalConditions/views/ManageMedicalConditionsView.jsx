import MedicalConditionsView from "./MedicalConditionsView";
import MedicalConditionsViewModel from "../viewModels/MedicalConditionsViewModel";

const ManageMedicalConditionsView = () => {
    const vm = new MedicalConditionsViewModel();
    return <MedicalConditionsView vm={vm} />;
};

export default ManageMedicalConditionsView;
import SpecializationsView from "./SpecializationsView.jsx";
import SpecializationsViewModel from "../viewModels/SpecializationsViewModel.js";

const ManageSpecializationsView = () => {
    const vm = new SpecializationsViewModel();
    return <SpecializationsView vm={vm} />;
};

export default ManageSpecializationsView;
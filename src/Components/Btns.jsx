import { useContext } from "react";
import { Context } from "./Context/ContextProvider.jsx";
import frame from "../assets/images/Frame.png";

const Btn = () => {
  const { setModal } = useContext(Context);

  return (
    <button className="addBtn" onClick={() => setModal(true)}>
      <img src={frame} alt="add" />
    </button>
  );
};

export default Btn;


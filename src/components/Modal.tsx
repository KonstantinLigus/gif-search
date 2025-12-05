import Box from "@mui/material/Box";
import ModalComp from "@mui/material/Modal";
import {
  type Dispatch,
  type FC,
  type ReactElement,
  type SetStateAction,
} from "react";

// import styled from "@emotion/styled";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: "25%",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
};

// const Wrapper = styled(Box)`
//   position: absolute;
//   top: 50%;
//   left: 50%;
//   transform: translate(-50%, -50%);
//   max-width: 25%;
//   background-color: "background.paper";
//   border: 2px solid #000;
//   box-shadow: 24;
// `;

type IModal = {
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  children: ReactElement;
};

const Modal: FC<IModal> = ({ isModalOpen, setIsModalOpen, children }) => {
  const handleClose = () => setIsModalOpen(false);

  return (
    <>
      <ModalComp
        open={isModalOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>{children}</Box>
      </ModalComp>
    </>
  );
};

export default Modal;

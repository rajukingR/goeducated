import { createPortal } from "react-dom";

export const ModalPortal = ({ children }) => {
  return createPortal(children, document.body); // or a specific div with id="modal-root"
};

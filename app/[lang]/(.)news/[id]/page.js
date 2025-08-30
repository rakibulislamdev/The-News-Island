import Modal from "@/app/components/Modal";
import ModalPopup from "@/app/components/ModalPopup";

export default function NewsDetailsInterceptedPage({ params }) {
  const { id } = params;
  return (
    <>
      <Modal>
        <ModalPopup id={id} />
      </Modal>
    </>
  );
}

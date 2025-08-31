"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function Modal({ children }) {
  const modalRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (!modalRef.current?.open) {
      modalRef.current?.showModal();
    }
  }, []);

  function onHide() {
    router.back();
  }

  function handleClickOutside(e) {
    if (e.target === modalRef.current) {
      modalRef.current.close();
      onHide();
    }
  }

  return createPortal(
    <dialog
      ref={modalRef}
      onClose={onHide}
      onClick={handleClickOutside}
      className="backdrop:bg-black/50 p-0 border-none rounded-md max-w-full"
    >
      {children}
    </dialog>,
    document.getElementById("modal-root")
  );
}

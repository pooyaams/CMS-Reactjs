import {useState} from "react";

function useModal() {

    const [modal, setModal] = useState({
        isOpen: false,
        title: null,
        type: null,
        entity: null,
        payLoad: null,
    });

    const openModal = (title, type, entity, payLoad = null) => {
        setModal({
            isOpen: true,
            title,
            type,
            entity,
            payLoad,
        })
    }

    const closeModal = () => {
        setModal({
            isOpen: false,
            title: null,
            type: null,
            entity: null,
            payLoad: null,
        })
    }

    return {modal, openModal, closeModal}
}

export default useModal;
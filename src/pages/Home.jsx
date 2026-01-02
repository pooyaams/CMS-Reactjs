import React, {useState} from 'react';
import BreadCrumb from "../components/commen/BreadCrumb.jsx";
import Summary from "../featurs/Summary/Summary.jsx";
import LastUsers from "../featurs/LastUsers/LastUsers.jsx";
import LastProducts from "../featurs/LastProducts/LastProducts.jsx";
import useFetch from "../hooks/useFetch.jsx";
import ConfirmDelete from "../components/commen/Modal/components/ConfirmDelete.jsx";
import DynamicForm from "../components/commen/Modal/components/DynamicForm.jsx";
import Modal from "../components/commen/Modal/Modal.jsx";
import useModal from "../hooks/useModal.jsx";
import productSchema from "../validators/product.js";
import toast from "react-hot-toast";
import useTitle from "../hooks/useTitle.jsx";

function Home() {
    const [productData, setProductData] = useState({});
    useTitle("داشبورد");

    const {data: users, error: usersError, loading: usersLoading} = useFetch(
        "http://localhost:3000/users"
    );

    const {data: products, error: productsError, loading: productsLoading, update, del} = useFetch(
        "http://localhost:3000/products"
    );

    const {modal, openModal, closeModal} = useModal();

    const handleModalSubmit = async () => {
        const {type, payLoad} = modal;

         if(type === "edit") {
            const result = productSchema.safeParse(productData);
            if (!result.success) {
                toast.error(result.error.issues[0].message);
                return;
            }

            const res = await update(payLoad.id, productData);

            if(res.ok) {
                toast.success("محصول با موفقیت ویرایش شد.");
            }else {
                toast.error("خطا در ویرایش محصول.");
            }
        } else if(type === "delete") {
            const res = await del(payLoad.id);

            if(res.ok) {
                toast.success(` ${payLoad.name} موفقیت حذف شد.`);
            }else {
                toast.error("خطا در حذف محصول.");
            }
        }

        closeModal();
    }

    return (
        <>
            <section className="content">
                <BreadCrumb location=""/>

                <Summary usersCount={users?.length} productsCount={products?.length} adminsCount="3" ticketsCount="12"/>

                <section className="after-hero">
                    <LastUsers users={users} isLoading={usersLoading} />

                    <LastProducts products={products} isLoading={productsLoading} openModal={openModal}/>
                </section>
            </section>
            <Modal title={modal.title} onClose={closeModal} isOpen={modal.isOpen} onSubmit={handleModalSubmit}>
                {
                    modal.type === "delete" && (<ConfirmDelete entity={modal.entity} payLoad={modal.payLoad}/>)
                }
                {
                    modal.type === "edit" ? (
                        <DynamicForm entity={modal.entity} initialValues={modal.payLoad} setValues={setProductData}/>
                    ) : ""
                }
            </Modal>
        </>
    );
}

export default Home;
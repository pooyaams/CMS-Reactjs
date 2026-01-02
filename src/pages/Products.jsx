import React, {useState} from 'react';
import BreadCrumb from "../components/commen/BreadCrumb.jsx";
import Table from "../components/commen/Table/Table.jsx";
import TableHead from "../components/commen/Table/components/TableHead.jsx";
import TableBody from "../components/commen/Table/components/TableBody.jsx";
import Loader from "../components/commen/Loader.jsx";
import TableRow from "../components/commen/Table/components/TableRow.jsx";
import {FaEdit, FaPlus, FaTrashAlt} from "react-icons/fa";
import useFetch from "../hooks/useFetch.jsx";
import usePagination from "../hooks/usePagination.jsx";
import useModal from "../hooks/useModal.jsx";
import Modal from "../components/commen/Modal/Modal.jsx";
import ConfirmDelete from "../components/commen/Modal/components/ConfirmDelete.jsx";
import DynamicForm from "../components/commen/Modal/components/DynamicForm.jsx";
import productSchema from "../validators/product.js";
import toast from "react-hot-toast";
import useTitle from "../hooks/useTitle.jsx";

const initialValues = {
    name: "",
    price: "",
    stock: "",
    slug: ""
}

function Products() {
    const [productData, setProductData] = useState(initialValues);
    useTitle("محصولات");

    const {data: products, error, loading, post, update, del} = useFetch(
        "http://localhost:3000/products",
    );

    const {modal, openModal, closeModal} = useModal();

    const handleModalSubmit = async () => {
        const {type, payLoad} = modal;


        if(type === "create") {
            const result = productSchema.safeParse(productData);
            if (!result.success) {
                toast.error(result.error.issues[0].message);
                return;
            }

            const res = await post(productData);

            if(res.ok) {
                toast.success("محصول با موفقیت اضافه شد.");
            }else {
                toast.error("خطا در ساخت محصول.");
            }
        } else if(type === "edit") {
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

    // pagination
    const {currentPage, pagesCount, onPageChange, startIndex, endIndex} = usePagination(products?.length, 10);
    const paginatedItems = [...products].reverse().slice(startIndex, endIndex);


    const button = (
        <button id="create-product" className="section-link" onClick={() => openModal("ساخت محصول", "create", "product", initialValues)}>
            <span> ایجاد محصول </span>
            <FaPlus/>
        </button>
    );

    return (
        <>
            <section className="content">
                <BreadCrumb location="/ محصولات"/>

                <Table title="لیست محصولات" button={button} count={products.length} pagination={{currentPage, pagesCount, onPageChange}}>
                    <TableHead>
                        <p>عنوان محصول</p>
                        <p>قیمت محصول</p>
                        <p>عنوان کوتاه</p>
                        <p>موجوی</p>
                        <p>مدیریت</p>
                    </TableHead>
                    <TableBody>
                        {
                            loading ? (<Loader/>) : (
                                paginatedItems.map((product) => (
                                    <TableRow key={product.id}>
                                        <p className="product-title">{product.name}</p>
                                        <p className="product-price">{product.price.toLocaleString("fa-IR")}</p>
                                        <p className="product-shortName">{product.slug}</p>
                                        <p className="product-shortName">{product.stock}</p>
                                        <div className="product-manage">
                                            <button className="edit-btn py-10" onClick={() => openModal("ویرایش محصول", "edit", "product", product)}>
                                                <FaEdit/>
                                            </button>
                                            <button className="remove-btn py-10" onClick={() => openModal("حذف محصول", "delete", "product", product)}>
                                                <FaTrashAlt/>
                                            </button>
                                        </div>
                                    </TableRow>
                                ))
                            )
                        }
                    </TableBody>
                </Table>


            </section>

            <Modal title={modal.title} onClose={closeModal} isOpen={modal.isOpen} onSubmit={handleModalSubmit}>
                {
                    modal.type === "delete" && (<ConfirmDelete entity={modal.entity} payLoad={modal.payLoad}/>)
                }
                {
                    modal.type === "edit" || modal.type === "create" ? (
                        <DynamicForm entity={modal.entity} initialValues={modal.payLoad} setValues={setProductData}/>
                    ) : ""
                }
            </Modal>
        </>
    );
}

export default Products;
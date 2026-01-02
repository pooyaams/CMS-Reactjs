import React, {useEffect, useState} from 'react';
import useFetch from "../hooks/useFetch.jsx";
import {FaBan, FaEdit, FaPlus, FaTrashAlt} from "react-icons/fa";
import BreadCrumb from "../components/commen/BreadCrumb.jsx";
import Table from "../components/commen/Table/Table.jsx";
import TableHead from "../components/commen/Table/components/TableHead.jsx";
import TableBody from "../components/commen/Table/components/TableBody.jsx";
import Loader from "../components/commen/Loader.jsx";
import TableRow from "../components/commen/Table/components/TableRow.jsx";
import Modal from "../components/commen/Modal/Modal.jsx";
import useModal from "../hooks/useModal.jsx";
import ConfirmDelete from "../components/commen/Modal/components/ConfirmDelete.jsx";
import usePagination from "../hooks/usePagination.jsx";
import DynamicForm from "../components/commen/Modal/components/DynamicForm.jsx";
import userSchema from "../validators/user.js";
import toast from "react-hot-toast";
import useTitle from "../hooks/useTitle.jsx";

const initialValues = {
    name: "",
    username: "",
    email: "",
    city: "",
    createdAt: new Date()

}

function Users() {
    const {modal, openModal, closeModal} = useModal();
    const [userData, setUserData] = useState(initialValues);

    useTitle("کاربران");

    const {data: users = [], error, loading, post, del, update} = useFetch("http://localhost:3000/users");

    // pagination
    const {currentPage, pagesCount, onPageChange, startIndex, endIndex} = usePagination(users?.length, 10);
    const paginatedItems = [...users].reverse().slice(startIndex, endIndex);

    const button = (
        <button id="create-product" className="section-link" onClick={() => openModal("ایجاد کاربر", "create", "user", initialValues)}>
            <span> ایجاد کاربر </span>
            <FaPlus/>
        </button>
    );

    const handelModalSubmit = async () => {
        const {type, payLoad} = modal;

        if (type === "create") {
            const result = userSchema.safeParse(userData);
            if (!result.success) {
                toast.error(result.error.issues[0].message);
                return;
            }

            const res = await post(userData);

            if (res.ok) {
                toast.success("کاربر با موفقیت ساخته شد.");
                closeModal();
            }else {
                toast.error("خطا در ساخت کاربر")
            }
        }else if (type === "edit") {

            const res = await update(payLoad.id, userData);

            if (res.ok) {
                toast.success(`کاربر ${payLoad.name} با موفقیت ویرایش شد.`);
                closeModal();
            }else {
                toast.error("خطا در ویرایش کاربر")
            }

        }else if (type === "delete") {
            const res = await del(payLoad.id);

            if (res.ok) {
                toast.success(`کاربر ${payLoad.name} با موفقیت اخراج شد.`);
                closeModal();
            }else {
                toast.error("خطا در اخراج کاربر")
            }

        }
    }

    return (
        <>
            <section className="content">
                <BreadCrumb location="/ کاربران"/>

                <Table title="لیست کابران" button={button} count={users.length}
                       pagination={{currentPage, pagesCount, onPageChange}}>
                    <TableHead>
                        <p>نام و نام خانوادگی</p>
                        <p>نام کاربری</p>
                        <p>آدرس ایمیل</p>
                        <p>شهر</p>
                        <p>تاریخ ثبت نام</p>
                        <p>مدیریت</p>
                    </TableHead>
                    <TableBody>
                        {
                            loading ? (<Loader/>) : (
                                paginatedItems.map((user) => (
                                    <TableRow key={user.id}>
                                        <p className="user-fullName">{user.name}</p>
                                        <p className="user-username">{user.username}</p>
                                        <p className="user-email">{user.email}</p>
                                        <p className="user-password">{user.city}</p>
                                        <p className="user-password">{user.createdAt.slice(0, 10)}</p>
                                        <div className="product-manage">
                                            <button className="edit-btn" onClick={() => openModal("ویرایش کاربر", "edit", "user", user)}>
                                                <FaEdit/>
                                            </button>
                                            <button className="remove-btn" onClick={() => openModal("اخراج کاربر", "delete", "user", user)}>
                                                <FaBan/>
                                            </button>
                                        </div>
                                    </TableRow>
                                ))
                            )
                        }
                    </TableBody>
                </Table>
            </section>

            <Modal title={modal.title} isOpen={modal.isOpen} onClose={closeModal} onSubmit={handelModalSubmit}>
                {
                    modal.type === "delete" && (
                        <ConfirmDelete entity={modal.entity} payLoad={modal.payLoad}/>
                    )
                }
                {
                    modal.type === "create" || modal.type === "edit" ? (
                        <DynamicForm entity={modal.entity} payLoad={modal.payLoad} initialValues={modal.payLoad} setValues={setUserData}/>
                    ) : ""
                }
            </Modal>
        </>

    );
}

export default Users;
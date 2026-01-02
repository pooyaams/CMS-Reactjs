import React from 'react';
import Table from "../../components/commen/Table/Table.jsx";
import {Link} from "react-router";
import {FaChevronLeft, FaEdit, FaTrashAlt} from "react-icons/fa";
import TableHead from "../../components/commen/Table/components/TableHead.jsx";
import TableBody from "../../components/commen/Table/components/TableBody.jsx";
import TableRow from "../../components/commen/Table/components/TableRow.jsx";
import Loader from "../../components/commen/Loader.jsx";

function LastProducts({products, isLoading, openModal}) {

    const button = (
        <Link to="/products" className="section-link">
            بیشتر
            <FaChevronLeft />
        </Link>
    );

    return (
        <Table title="آخرین محصولات" button={button} count={products.length}>
            <TableHead>
                <p>عنوان محصول</p>
                <p>قیمت محصول</p>
                <p>عنوان کوتاه</p>
                <p>مدیریت</p>
            </TableHead>
            <TableBody>
                {
                    isLoading ? (<Loader/>) : (
                        [...products].reverse().slice(0, 6).map((product) => (
                            <TableRow key={product.id}>
                                <p className="product-title">{product.name}</p>
                                <p className="product-price">{product.price.toLocaleString("fa-IR")}</p>
                                <p className="product-shortName">{product.slug}</p>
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
    );
}

export default LastProducts;
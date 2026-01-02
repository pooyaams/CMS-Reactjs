import React from 'react';
import TableHeader from "./components/tableHeader.jsx";
import Pagination from "../Pagination.jsx";

function Table({title, button, count, children, pagination}) {
    return (
        <section className="table-component">
            <span className="ui-border emerald top"></span>

            <TableHeader title={title} button={button} count={count}/>

            <div>
                {children}
            </div>

            <div className="table-footer">
                {
                    pagination && <Pagination
                        currentPage={pagination.currentPage}
                        pagesCount={pagination.pagesCount}
                        onPageChange={pagination.onPageChange}
                    />
                }
            </div>
        </section>
    );
}

export default Table;
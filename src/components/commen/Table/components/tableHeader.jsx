import React from 'react';

function TableHeader({title, count, button}) {
    return (
        <div className="section-header">
            <div>
                <p className="title-text">{title}</p>
                <p className="products-count-text caption-text">
                    <span className="products-data">{count}</span>
                    <span> رکورد یافت شد. </span>
                </p>
            </div>
            {
                button
            }
        </div>
    );
}

export default TableHeader;
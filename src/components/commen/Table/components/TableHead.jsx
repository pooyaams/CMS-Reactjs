import React from 'react';

function TableHead({children}) {
    return (
        <div className="table-head-row">
            {children}
        </div>
    );
}

export default TableHead;
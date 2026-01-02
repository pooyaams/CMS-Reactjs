import React from 'react';

function ConfirmDelete({entity, payLoad}) {
    return (
        <>
            {
                entity === "user" && (
                    <p className="remove-text">آیا از اخراج کردن {payLoad.name} اطمینان دارید؟</p>
                )
            }
            {
                entity === "product" && (
                    <p className="remove-text">آیا از حذف محصول {payLoad.name} اطمینان دارید؟</p>

                )
            }
        </>
    );
}

export default ConfirmDelete;
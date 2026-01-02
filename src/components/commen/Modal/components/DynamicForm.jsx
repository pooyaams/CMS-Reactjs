import React, {useEffect, useState} from 'react';

function DynamicForm({entity, initialValues = {}, setValues}) {

    const [form, setForm] = useState(initialValues);

    useEffect(() => {
        setForm(initialValues);
        setValues(initialValues);
    }, [initialValues]);

    const entityFields = {
        user: [
            {name: "name", label: "نام", type: "text"},
            {name: "username", label: "نام کاربری", type: "text"},
            {name: "email", label: "ایمیل", type: "email"},
            {name: "city", label: "شهر", type: "text"}
        ],
        product: [
            {name: "name", label: "نام محصول", type: "text"},
            {name: "slug", label: "نام کوتاه", type: "text"},
            {name: "price", label: "قیمت", type: "number"},
            {name: "stock", label: "موجودی", type: "number"}
        ]
    };

    const onChange = (event, name) => {
        const newForm = {...form, [name]: name === "price" || name === "stock" ? +event.target.value : event.target.value}
        setForm(newForm);
        setValues(newForm);
    }

    return (
        <>
            {
                entity === "user" && (
                    entityFields.user.map((item) => (
                        <input
                            key={item.name}
                            type={item.type}
                            className="modal-input"
                            placeholder={item.label + " کاربر را وارد کنید"}
                            id={"user-" + item.name}
                            value={form?.[item.name] || ""}
                            onChange={(e) => onChange(e, item.name)}
                        />
                    ))
                )
            }
            {
                entity === "product" && (
                    entityFields.product.map((item) => (
                        <input
                            key={item.name}
                            type={item.type}
                            className="modal-input"
                            placeholder={item.label + " محصول را وارد کنید"}
                            id={"product-" + item.name}
                            value={form?.[item.name] || ""}
                            onChange={(e) => onChange(e, item.name)}
                        />
                    ))
                )
            }
        </>
    );
}

export default DynamicForm;
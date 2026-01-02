import * as z from 'zod';

const productSchema = z.object({
    name: z.string()
        .trim()
        .min(1, "نام محصول نباید خالی باشد."),

    slug: z.string()
        .trim()
        .min(1, "نام کوتاه نباید خالی باشد.")
        .max(20, "نام کوتاه نباید بیشتر از 20 کاراکتر باشد.")
        .regex(/^[a-zA-Z0-9-]+$/),

    stock: z.number("موجودی باید عدد باشد.")
        .min(1, "موجودی نباید خالی باشد."),

    price: z.number("مبلغ باید عدد باشد.")
        .min(1, "مبلغ نباید خالی باشد.")
});

export default productSchema;
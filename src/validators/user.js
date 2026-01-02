import * as z from 'zod';

const userSchema = z.object({
    name: z.string()
        .trim()
        .min(1, "نام کاربر نباید خالی باشد."),

    username: z.string()
        .trim()
        .min(5, "نام کاربری باید بیشتر از 5 کاراکتر باشد."),

    email: z.string()
        .trim()
        .min(1, "ایمیل نباید خالی باشد.")
        .email("ایمیل معتبر نیست."),

    city: z.string()
        .trim()
        .min(1, "شهر نباید خالی باشد.")
});

export default userSchema;
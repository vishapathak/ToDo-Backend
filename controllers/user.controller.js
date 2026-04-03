// Zod library import kar rahe hain (validation ke liye use hoti hai)
const z = require('zod');

// User model import kar rahe hain (database me data save karne ke liye)
const User = require('../models/user.model');

// Yeh ek schema hai jisme hum define karte hain ki user ka data kaisa hona chahiye
const UserRegistrationSchema = z.object({
    
    // first_name optional hai (user bheje ya na bheje, dono chalega)
    first_name: z.string().optional(),

    // last_name bhi optional hai, lekin agar aaya toh string hona chahiye
    last_name: z.string({ error: "Invalid type from zod" }).optional(),

    // email field → string hona chahiye aur valid email format me hona chahiye
    email: z.string().email({ error: "Invalid email from zod" }),

    // phone validation
    phone: z
        .string() // phone string hona chahiye
        .trim()   // extra spaces hata deta hai start/end se
        .regex(/^\+?[0-9\s-]{10,15}$/, {
            error: "Enter a valid phone number", // agar match nahi hua toh error
        }),

    // password validation
    password: z
        .string() // password string hona chahiye
        .min(6, { error: "Password must be at least 6 characters long" }) // minimum 6 length
        .regex(
            // regex ka matlab:
            // kam se kam 1 lowercase, 1 uppercase, 1 number aur 1 special char hona chahiye
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
            {
                error:
                    "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
            }
        ),
});

// Yeh function user register karne ke liye hai (API controller)
async function registerUser(req, res) {
    try {
        // frontend se jo data aata hai wo req.body me hota hai
        const body = req.body;

        // Zod schema se validate kar rahe hain
        // agar data galat hua toh yahi error throw karega
        const validatedData = UserRegistrationSchema.parse(body);

        // database me user create kar rahe hain
        // NOTE: ideally isko await karna chahiye (async operation hai)
        const user = await User.create(validatedData);

        // success response bhej rahe hain
        res.status(201).json({
            data: user, // user ka data return kar rahe hain
            message: 'User registered successfully'
        });

    } catch (error) {
        // agar validation ya DB me koi error aaya toh yahan aayega

        res.status(500).json({
            message: 'Error registering user',

            // error.message ko parse kar rahe hain (yeh best practice nahi hai)
            error: JSON.parse(error.message)
        });
    }
}

// function export kar rahe hain taaki routes me use ho sake
module.exports = {
    registerUser
};
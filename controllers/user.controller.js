const z = require('zod');

const UserRegistrationSchema = z.object({
    first_name: z.string().optional(),
    last_name: z.string("Invalid type from zod").optional(),
    email: z.email("Invalid email from zod"),
});

function registerUser(req, res) {
    try {
        const body = req.body;

        const validatedData = UserRegistrationSchema.parse(body);

        res.status(201).json({ 
            data: body, 
            validatedData, 
            message: 'User registered successfully' 
        });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: JSON.parse(error.message) });
    }
}

module.exports = {
    registerUser
};
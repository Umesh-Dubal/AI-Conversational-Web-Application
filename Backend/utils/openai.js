import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.GROQ_API_KEY;

const getOpenAPIResponse = async (message) => {
    try {
        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openai/gpt-oss-20b",
                    messages: [
                        {
                            role: "user",
                            content: message
                        }
                    ]
                })
            }
        );

        const responseText = await response.text();

        if (!response.ok) {
            console.error("Groq Status:", response.status);
            console.error("Groq Response:", responseText);

            throw new Error(
                `Groq API Error: ${response.status}`
            );
        }

        const data = JSON.parse(responseText);

        return data.choices[0].message.content;

    } catch (err) {
        console.error("Groq API Error:", err.message);
        throw err;
    }
};

export default getOpenAPIResponse;
import OpenAI from "openai";
const client = new OpenAI();

const response = await client.responses.create({
    model: "gpt-4.1",
    input: "car aciidents from 2000 to 2020",
    instructions:"only make graphs.Return only JSON. Don't give explanation or Python code",
});

console.log(response.output_text);
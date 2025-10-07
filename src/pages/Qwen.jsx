import { pipeline, TextStreamer } from "@huggingface/transformers";

function downloadModel() {
    // This function can be used to trigger model download or any other action
    console.log("Download model button clicked");
}

function processUserInput() {
    const userPrompt = document.getElementById("userInput").value;
    //pass to worker to process
}

// Create a text generation pipeline
const generator = await pipeline(
    "text-generation",
    "onnx-community/Qwen3-0.6B-ONNX",
    //{ dtype: "q4f16" },
    { dtype: "fp16" },
);

// Define the list of messages
const messages = [
    { role: "system", content: "You are a helpful assistant." },
    { role: "user", content: "Write me a poem about Machine Learning." },
];

// Generate a response
const output = await generator(messages, {
    max_new_tokens: 512,
    do_sample: false,
    streamer: new TextStreamer(generator.tokenizer, { skip_prompt: true, skip_special_tokens: true }),
});

console.log(output[0].generated_text.at(-1).content);

export default function Qwen() {
    return (
        <div>
            <h1>Qwen Page</h1>
            <p>This is the basic page content.</p>

            <button onClick={downloadModel}>Download Model</button>

            <input id="userInput" type="text" placeholder="Type your prompt here" />
            <textarea id="botAnswer" placeholder="Generated text will appear here" rows={10} cols={50} readOnly></textarea>
            
            <button onClick={processUserInput}>Process</button>
        </div>
    );
}

//https://huggingface.co/Qwen/Qwen3-0.6B
//https://huggingface.co/onnx-community/Qwen3-0.6B-ONNX
//https://huggingface.co/docs/transformersjs/tasks/text_generation


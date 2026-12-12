"use client";
import Image from "next/image";
import { generateTextAction } from "@/app/actions/aiActions";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
export default function Home() {
  const [prompt, setPrompt] = useState<string>("");

  const [output, setOutput] = useState<string>("");
  const handelSendPrompt = async () => {
    const response = await generateTextAction(prompt);
    setOutput(response);
  };

  return (
    <main className="flex w-screen h-screen flex-col items-center justify-between px-20 py-6 pb-6 overflow-auto">
      {output && (
        <div className="pb-20">
          <h1 className="text-2xl font-bold mb-4">AI response:</h1>
          <ReactMarkdown>{output}</ReactMarkdown>
        </div>
      )}

      <div className="input-area fixed bottom-6 px-24 py-2 flex items-center justify-between w-full ">
        <input
          className="border p-2 rounded-md w-[80%] outline-none"
          placeholder="Type your message here..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          className="bg-neutral-700 text-white p-2 cursor-pointer rounded-md ml-4 w-[18%]"
          onClick={handelSendPrompt}
        >
          Send
        </button>
      </div>
    </main>
  );
}

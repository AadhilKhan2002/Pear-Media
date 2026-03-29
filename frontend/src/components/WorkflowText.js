import React, { useState } from "react";
import { enhancePrompt, generateImage } from "../utils/api";

export default function WorkflowText() {
  const [input, setInput] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEnhance = async () => {
    try {
      setLoading(true);
      const res = await enhancePrompt(input);
      setEnhanced(res.data.text);
    } catch (err) {
      console.error(err);
      alert("Enhance failed. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const res = await generateImage(enhanced);
      setImage(res.data.image);
    } catch (err) {
      console.error(err);
      alert("Image generation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Text → Image</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter prompt"
      />

      <button onClick={handleEnhance} disabled={loading}>
        {loading ? "Enhancing..." : "Enhance"}
      </button>

      {enhanced && (
        <>
          <textarea
            value={enhanced}
            onChange={(e) => setEnhanced(e.target.value)}
          />
          <button onClick={handleGenerate} disabled={loading}>
            Generate Image
          </button>
        </>
      )}

      {image && <img src={image} alt="generated" width={300} />}
    </div>
  );
}
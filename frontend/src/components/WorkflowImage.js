import React, { useState } from "react";
import { analyzeImage, generateImage } from "../utils/api";

export default function WorkflowImage() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [image, setImage] = useState("");

  const handleUpload = (e) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setFile(reader.result);
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  const handleAnalyze = async () => {
    try {
      const res = await analyzeImage(file);
      setAnalysis(res.data);
    } catch (err) {
      alert("Analysis failed");
    }
  };

  const handleGenerate = async () => {
    try {
      const prompt = `A ${analysis.style} image of ${
        analysis.subject
      } with ${analysis.colors.join(", ")}`;

      const res = await generateImage(prompt);
      setImage(res.data.image);
    } catch (err) {
      alert("Generation failed");
    }
  };

  return (
    <div>
      <h2>Image → Style Variations</h2>

      <input type="file" onChange={handleUpload} />
      <button onClick={handleAnalyze}>Analyze</button>

      {analysis && (
        <>
          <pre>{JSON.stringify(analysis, null, 2)}</pre>
          <button onClick={handleGenerate}>Generate Variation</button>
        </>
      )}

      {image && <img src={image} alt="variation" width={300} />}
    </div>
  );
}
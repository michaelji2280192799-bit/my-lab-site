import { useState } from "react";
import ChemicalPanel from "./components/ChemicalPanel";
import PathwayGraph from "./components/PathwayGraph";

export default function App() {
  const [gene, setGene] = useState("");
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const searchGene = async () => {
    const res = await fetch(
      `https://rest.uniprot.org/uniprotkb/search?query=${gene}&format=json`
    );
    const json = await res.json();
    const protein = json?.results?.[0];

    if (!protein) return;

    const newNodes = [
      {
        id: "gene",
        data: { label: gene },
        position: { x: 0, y: 100 },
        style: { background: "#93c5fd" }
      },
      {
        id: "protein",
        data: { label: protein.primaryAccession },
        position: { x: 200, y: 100 },
        style: { background: "#86efac" }
      },
      {
        id: "pathway",
        data: { label: "Apoptosis" },
        position: { x: 400, y: 100 },
        style: { background: "#fde68a" }
      }
    ];

    const newEdges = [
      { id: "e1", source: "gene", target: "protein" },
      { id: "e2", source: "protein", target: "pathway" }
    ];

    setNodes(newNodes);
    setEdges(newEdges);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>🧬 Bio Platform</h1>

      {/* 化学 */}
      <ChemicalPanel />

      {/* Gene */}
      <div style={{ marginTop: 40 }}>
        <h2>🧬 Gene</h2>

        <input value={gene} onChange={(e) => setGene(e.target.value)} />
        <button onClick={searchGene}>Search</button>

        <PathwayGraph nodes={nodes} edges={edges} />
      </div>
    </div>
  );
}
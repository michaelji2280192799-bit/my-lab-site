import { useState } from "react";
import MoleculeViewer from "./MoleculeViewer";

export default function ChemicalPanel() {
  const [compound, setCompound] = useState("");
  const [data, setData] = useState(null);

  const search = async () => {
    const cidRes = await fetch(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${compound}/cids/JSON`
    );
    const cidJson = await cidRes.json();
    const cid = cidJson?.IdentifierList?.CID?.[0];

    const detailRes = await fetch(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${cid}/property/MolecularFormula,MolecularWeight,IUPACName/JSON`
    );
    const detailJson = await detailRes.json();
    const d = detailJson?.PropertyTable?.Properties?.[0];

    setData({ cid, ...d });
  };

  return (
    <div>
      <h2>🧪 Chemical</h2>

      <input
        value={compound}
        onChange={(e) => setCompound(e.target.value)}
      />

      <button onClick={search}>Search</button>

      {data && (
        <div>
          <p>Formula: {data.MolecularFormula}</p>
          <p>Weight: {data.MolecularWeight}</p>
          <p>IUPAC: {data.IUPACName}</p>

          {/* 3D */}
          <MoleculeViewer cid={data.cid} />
        </div>
      )}
    </div>
  );
}
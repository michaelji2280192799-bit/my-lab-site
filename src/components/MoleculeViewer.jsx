import { useEffect, useRef } from "react";
import { createPluginUI } from "molstar/lib/mol-plugin-ui";
import { DefaultPluginSpec } from "molstar/lib/mol-plugin/spec";

export default function MoleculeViewer({ cid }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!cid) return;

    let plugin;

    async function init() {
      plugin = await createPluginUI(ref.current, {
        spec: DefaultPluginSpec()
      });

      const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${cid}/SDF?record_type=3d`;

      const data = await plugin.builders.data.download({ url });
      const traj = await plugin.builders.structure.parseTrajectory(data, "sdf");
      await plugin.builders.structure.hierarchy.applyPreset(traj, "default");
    }

    init();

    return () => plugin?.dispose();
  }, [cid]);

  return <div ref={ref} style={{ height: 400 }} />;
}
import ReactFlow, { ReactFlowProvider } from "reactflow";
import "reactflow/dist/style.css";

export default function PathwayGraph({ nodes, edges }) {
  return (
    <div style={{ height: 320 }}>
      {nodes.length > 0 ? (
        <ReactFlowProvider>
          <ReactFlow nodes={nodes} edges={edges} fitView />
        </ReactFlowProvider>
      ) : (
        <p>🔍 Search gene to generate pathway</p>
      )}
    </div>
  );
}
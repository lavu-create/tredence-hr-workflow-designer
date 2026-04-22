export default function Sidebar({ addNode }) {
  return (
    <div className="w-64 bg-white border-r border-slate-200 p-4">
      <h2 className="text-xl font-semibold mb-4">Nodes</h2>

      <div className="space-y-3">
        <button
          onClick={() => addNode("start", "Start Node")}
          className="w-full text-left p-3 rounded-lg bg-white border shadow-sm hover:bg-indigo-50 hover:border-indigo-400 transition"
        >
          Start Node
        </button>

        <button
          onClick={() => addNode("task", "Task Node")}
          className="w-full text-left p-3 rounded-lg bg-white border shadow-sm hover:bg-indigo-50 hover:border-indigo-400 transition"
        >
          Task Node
        </button>

        <button
          onClick={() => addNode("approval", "Approval Node")}
          className="w-full text-left p-3 rounded-lg bg-white border shadow-sm hover:bg-indigo-50 hover:border-indigo-400 transition"
        >
          Approval Node
        </button>

        <button
          onClick={() => addNode("automated", "Automated Node")}
          className="w-full text-left p-3 rounded-lg bg-white border shadow-sm hover:bg-indigo-50 hover:border-indigo-400 transition"
        >
          Automated Node
        </button>

        <button
          onClick={() => addNode("end", "End Node")}
          className="w-full text-left p-3 rounded-lg bg-white border shadow-sm hover:bg-indigo-50 hover:border-indigo-400 transition"
        >
          End Node
        </button>
      </div>
    </div>
  );
}
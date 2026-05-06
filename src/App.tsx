import ReportsManager from "./components/ReportsManager";
import EditorLayout from "./components/EditorLayout";

function App() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar fijo */}
      <aside className="w-64 border-r bg-white">
        <ReportsManager />
      </aside>

      {/* Área principal: Editor + Preview */}
      <main className="flex-1 p-4 overflow-auto">
        <EditorLayout />
      </main>
    </div>
  );
}

export default App;
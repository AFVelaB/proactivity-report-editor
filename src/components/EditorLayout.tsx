import PanelEditor from "./PanelEditor";
import PanelPreview from "./PanelPreview";
import CategoryEditor from "./CategoryEditor";

export default function EditorLayout() {
  return (
    <div className="flex h-full w-full">
      {/* Main area */}
      <div className="flex-1 flex">
        {/* Editor */}
        <div className="w-1/2 overflow-y-auto border-r bg-white">
          <div className="p-6 space-y-6">
            <PanelEditor />
            <CategoryEditor />   {/* 👈 Aquí queda fijo */}
          </div>
        </div>

        {/* Preview */}
        <div className="w-1/2 overflow-y-auto bg-gray-50">
          <div className="p-6">
            <PanelPreview />
          </div>
        </div>
      </div>
    </div>
  );
}
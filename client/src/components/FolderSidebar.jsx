import { toId } from '../utils/format';

export default function FolderSidebar({
  rootFolder,
  subfolders,
  selectedSubfolderId,
  onSelect,
  canManageSubfolders,
  newSubfolderName,
  onNewSubfolderNameChange,
  onCreateSubfolder,
  onDeleteSubfolder,
}) {
  const rootId = toId(rootFolder?._id);

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Folders
        </p>
        <p className="mt-1 truncate font-semibold text-slate-900">
          {rootFolder?.name || '—'}
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        <button
          type="button"
          onClick={() => onSelect(null)}
          className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm ${
            !selectedSubfolderId
              ? 'bg-brand-50 font-medium text-brand-700'
              : 'text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span>📂</span>
          <span className="truncate">(root)</span>
        </button>

        {subfolders.map((sf) => {
          const sfId = toId(sf._id);
          const active = selectedSubfolderId === sfId;
          return (
            <div
              key={sfId}
              className={`group flex items-center ${
                active ? 'bg-brand-50' : 'hover:bg-slate-50'
              }`}
              style={{ paddingLeft: `${12 + (sf.depth || 1) * 12}px` }}
            >
              <button
                type="button"
                onClick={() => onSelect(sfId)}
                className={`flex min-w-0 flex-1 items-center gap-2 py-2 pr-1 text-left text-sm ${
                  active ? 'font-medium text-brand-700' : 'text-slate-700'
                }`}
              >
                <span className="shrink-0">📁</span>
                <span className="truncate">{sf.name}</span>
              </button>
              {canManageSubfolders && (
                <button
                  type="button"
                  title="Delete subfolder"
                  onClick={() => onDeleteSubfolder(sfId, sf.name)}
                  className="mr-2 hidden shrink-0 text-xs text-red-500 group-hover:inline"
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
      </nav>

      {canManageSubfolders && (
        <form
          onSubmit={onCreateSubfolder}
          className="border-t border-slate-200 p-3"
        >
          <input
            type="text"
            value={newSubfolderName}
            onChange={(e) => onNewSubfolderNameChange(e.target.value)}
            placeholder="New subfolder"
            className="mb-2 w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-900"
          >
            Add subfolder
          </button>
        </form>
      )}
    </aside>
  );
}

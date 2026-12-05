export function ToolkitTabs({ activeTab, onNavigate }) {
  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="toolkit-switch-bar" role="tablist" aria-label="實戰解憂工具切換">
      <a
        href="#/rx"
        id="toolkit-tab-rx"
        role="tab"
        aria-selected={activeTab === 'rx'}
        className={`toolkit-switch-pill ${activeTab === 'rx' ? 'active' : ''}`}
        onClick={(e) => handleLink(e, '#/rx')}
      >
        <span className="seal-solid toolkit-mini-seal">處方</span>
        <span>痛點處方籤（即刻開方）</span>
      </a>
      <a
        href="#/quiz"
        id="toolkit-tab-quiz"
        role="tab"
        aria-selected={activeTab === 'quiz'}
        className={`toolkit-switch-pill ${activeTab === 'quiz' ? 'active' : ''}`}
        onClick={(e) => handleLink(e, '#/quiz')}
      >
        <span className="seal-outline toolkit-mini-seal">自測</span>
        <span>華夏策略人格自測（6 題）</span>
      </a>
    </div>
  );
}

const PageHeader = ({ title, actionLabel, onAction }) => {
    return (
        <header className="app-header">
            <h1 className="app-title text-[clamp(1.5rem,4vw,1.9rem)]">{title}</h1>
            {actionLabel && (
                <div className="header-actions flex gap-3">
                    <button id="btn-open-modal" className="btn-add-task" onClick={onAction}>
                        {actionLabel}
                    </button>
                </div>
            )}
        </header>
    );
};

export default PageHeader;
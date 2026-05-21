type AndersenSupportPanelProps = {
  intro?: string;
  title?: string;
};

export function AndersenSupportPanel({ title }: AndersenSupportPanelProps) {
  const heading = title && title !== "Help Centre" ? title : "Andersen Support";

  return (
    <article className="puck-support-panel-card">
      <header className="puck-support-panel-header">
        <span className="puck-support-panel-title-group">
          <span className="puck-support-panel-brow">Experimental</span>
          <h2>{heading}</h2>
          <span className="puck-support-panel-note">Coming soon</span>
        </span>
      </header>
    </article>
  );
}

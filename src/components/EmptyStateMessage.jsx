export default function EmptyStateMessage({ message, actionContent }) {
  return (
    <div className="empty-state">
      <p className="empty-state__message">{message}</p>
      {actionContent ? <div className="empty-state__action">{actionContent}</div> : null}
    </div>
  )
}

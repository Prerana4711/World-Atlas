import React from "react";

/** A friendly box for errors and empty results, with an optional action. */
const StatusMessage = ({ title, children, action }) => (
  <div className="status-message" role="status">
    <p className="status-message__title">{title}</p>
    {children && <p className="status-message__text">{children}</p>}
    {action}
  </div>
);

export default StatusMessage;

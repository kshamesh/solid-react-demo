export const badExampleCode = `// NotificationBad.tsx
export const NotificationBad = ({ type, message }) => {
  // VIOLATION: To add a new type, we must modify this switch
  switch (type) {
    case 'info': return <Info ... />;
    case 'error': return <XCircle ... />;
    // We have to open this file to add 'success'
  }
  return ...;
};`;

export const goodExampleCode = `// 1. Notification.tsx (Base)
// Closed for modification: Core logic doesn't change
export const Notification = ({ icon, children, className }) => (
  <div className={clsx('notification', className)}>
    <div className="icon">{icon}</div>
    <div className="content">{children}</div>
  </div>
);

// 2. NotificationExtensions.tsx (Extensions)
// Open for extension: We can create limitless variations
export const ErrorNotification = ({ msg }) => (
  <Notification icon={<XCircle />} className="error">
    {msg}
  </Notification>
);

// New feature? No problem. No need to touch Notification.tsx
export const FeatureNotification = ({ msg }) => (
  <Notification icon={<Zap />} className="feature">
    {msg}
  </Notification>
);`;

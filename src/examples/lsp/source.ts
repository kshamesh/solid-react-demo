export const badExampleCode = `// RedButtonBad.tsx
export const RedButtonBad = ({ isUrgent, onClick, ...props }) => {
  // VIOLATION: Subtypes must behave like their base types.
  // 1. Precondition strengthening
  if (props.disabled) {
    throw new Error('RedButton cannot be disabled!'); 
  }

  const handleClick = (e) => {
    // 2. Postcondition weakening / Behavior change
    if (isUrgent) {
      alert("URGENT! (OnClick ignored)");
      return; 
    }
    onClick?.(e);
  };

  return <Button {...props} onClick={handleClick} ... />;
};`;

export const goodExampleCode = `// UrgentButtonGood.tsx
// GOOD: A subclass should be substitutable for its superclass.
export const UrgentButtonGood = (props) => {
  // This component acts exactly like a Button.
  // It handles 'disabled', 'onClick', etc. correctly.
  // It only ADDS styling/behavior, never removes or breaks it.
  
  return (
    <Button 
      variant="danger" 
      icon={<AlertCircle />} 
      {...props} 
    />
  );
};`;

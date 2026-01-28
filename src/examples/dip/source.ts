export const badExampleCode = `// LoginFormBad.tsx
export const LoginFormBad = () => {
  const handleSubmit = async () => {
    // VIOLATION: Component knows too much about the API layer.
    // Hard dependency on 'fetch' and specific URL.
    // Cannot be tested easily without global side effects.
    const res = await fetch('https://api.example.com/login', ...);
  };
  return <form ... />;
};`;

export const goodExampleCode = `// useAuth.ts (Abstraction)
// Defines the contract (methods) but hides implementation.
export const useAuth = (service = defaultService) => {
  // Logic allows swapping services (e.g. MockService for testing)
  return { login: service.login, ... };
};

// LoginFormGood.tsx
export const LoginFormGood = () => {
  // Component depends on the abstraction (Hook/Context)
  // Not on 'fetch' or specific API URLs.
  const { login } = useAuth(); 

  return <form onSubmit={() => login(...)} ... />;
};`;

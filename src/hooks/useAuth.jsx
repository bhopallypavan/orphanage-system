export default function useAuth() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const hasRole = (...roles) => roles.includes(user?.role);

  return { user, hasRole };
}
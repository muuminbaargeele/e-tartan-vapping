import { Log, User, UserManager, WebStorageStateStore } from 'oidc-client-ts';

export const oidcConfig = {
  authority: 'https://auth.spacetimedb.com/oidc',
  client_id: 'client_032iSPhpaunBM4SGWchUbb',
  redirect_uri: `${window.location.origin}/callback`,
  post_logout_redirect_uri: `${window.location.origin}`,
  response_type: 'code',
  scope: 'openid profile email',
  loadUserInfo: false, // Often ID token contains enough info, reducing extra fetch
  monitorSession: true,
  filterProtocolClaims: true,
  usePkce: true,
};

export const userManager = new UserManager(oidcConfig);

export async function signinRedirect() {
  try {
    await userManager.clearStaleState();
    await userManager.signinRedirect();
  } catch (error) {
    console.error("signinRedirect error:", error);
    throw error;
  }
}

export async function signinRedirectCallback() {
  try {
    const user = await userManager.signinRedirectCallback(window.location.href);
    return user;
  } catch (error) {
    console.error("signinRedirectCallback error:", error);
    throw error;
  }
}

export async function signout() {
  try {
    // Clear OIDC user data locally without redirecting the browser
    await userManager.removeUser();
  } catch (error) {
    console.error("signout error:", error);
  }
}

export async function getUser(): Promise<User | null> {
  try {
    return await userManager.getUser();
  } catch {
    return null;
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const user = await getUser();
  return user !== null && !user.expired;
}

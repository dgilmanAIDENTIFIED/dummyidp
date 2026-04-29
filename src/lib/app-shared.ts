export type App = {
  id: string;
  users: AppUser[];
  spAcsUrl?: string;
  spEntityId?: string;
  scimBaseUrl?: string;
  scimBearerToken?: string;
};

export type AppUser = {
  email: string;
  firstName: string;
  lastName: string;
};

function getBaseUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_DUMMYIDP_CUSTOM_DOMAIN ??
    process.env.VERCEL_URL ??
    "https://dummyidp.com";

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  return url.startsWith("localhost") ? `http://${url}` : `https://${url}`;
}

export function appIdpEntityId(app: App): string {
  return `${getBaseUrl()}/apps/${app.id}`;
}

export function appIdpRedirectUrl(app: App): string {
  return `${getBaseUrl()}/apps/${app.id}/sso`;
}

export function appIdpMetadataUrl(app: App): string {
  return `${getBaseUrl()}/apps/${app.id}/metadata`;
}

export function appLoginUrl(app: App): string {
  return `${getBaseUrl()}/apps/${app.id}/login`;
}

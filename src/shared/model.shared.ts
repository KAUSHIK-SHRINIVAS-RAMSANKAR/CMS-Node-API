interface AtPayload {
  readonly sid: string;
  readonly LoggedUserGuid: string;
  readonly LoggedInAccessTokenId: string;
  readonly RoleId: string;
  readonly RoleName: string;
  readonly TenantGuid: string;
  readonly IPAddress: string;
}

export { AtPayload };

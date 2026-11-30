export const permissionKeys = {
  all: ['permissions'],
  roles: () => ['permissions', 'role'],
  role: (roleId) => ['permissions', 'role', roleId],
}

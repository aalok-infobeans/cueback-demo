const Role = class {
  static displayString(role) {
    if (role == Role.Alumni) {
      return 'Alumni';
    }
    if (role == Role.Admin) {
      return 'Superadmin';
    }
    if (role == Role.Supervisor) {
      return 'Supervisor';
    }
    return '';
  }

  static getList() {
    return [Role.Alumni, Role.Superadmin, Role.Supervisor];
  }
};
Role.Alumni = 1;
Role.Superadmin = 2;
Role.Supervisor = 3;

module.exports = Role;

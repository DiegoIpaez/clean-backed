import { ValidationError } from './../../../shared/domain/errors/domain.errors.ts';
import { isUuid } from '../../../shared/domain/validators/uuid.ts';

const userRoles = ['user', 'admin', 'sales'] as const;
export type UserRole = (typeof userRoles)[number];

export interface CreateUserData {
  name: string;
  email: string;
  role?: UserRole;
}

export interface CreateUserProps extends CreateUserData {
  id: string;
}

export class User {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: UserRole;

  private constructor(user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  }) {
    const { id, name, role, email } = user;

    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;

    Object.freeze(this);
  }

  static create(input: CreateUserProps): User {
    const { id, name, email, role = 'user' } = input;

    const cleanId = id.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanEmail = User.normalizeEmail(email);

    if (!isUuid(cleanId)) {
      throw new ValidationError('El id debe ser un UUID válido.');
    }
    if (!cleanName) throw new ValidationError('El nombre es obligatorio.');
    if (!userRoles.includes(role)) {
      throw new ValidationError(`El role ${role} no es valido.`);
    }

    if (!cleanEmail.includes('@'))
      throw new ValidationError('El email debe de contener una @');

    return new User({
      id: cleanId,
      name: cleanName,
      email: cleanEmail,
      role: role,
    });
  }

  static normalizeEmail(email: string) {
    return email.trim().toLowerCase();
  }
}

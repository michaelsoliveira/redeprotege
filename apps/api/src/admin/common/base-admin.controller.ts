import { AdminRole } from '@prisma/client';
import { Roles } from '../../auth/decorators/roles.decorator';

/** Both roles may draft content; only ADMIN may publish/unpublish/delete. */
export const EditRoles = () => Roles(AdminRole.ADMIN, AdminRole.EDITOR);
export const PublishRoles = () => Roles(AdminRole.ADMIN);

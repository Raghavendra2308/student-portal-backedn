import { prisma } from '../../config/db';
import { RegisterInput } from './auth.validator';

export const findUserByEmailOrUsername = async (email: string, username: string) => {
  return prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }],
    },
  });
};

export const findUserByUsername = async (username: string) => {
  return prisma.user.findUnique({
    where: { username },
  });
};

export const createStudentUser = async (data: RegisterInput & { password: string }) => {
  return prisma.user.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      username: data.username,
      password: data.password,
      role: 'STUDENT',
    },
  });
};

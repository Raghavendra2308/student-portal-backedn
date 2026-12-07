import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Role } from '@prisma/client';
import { env } from '../../config/env';
import { ApiError } from '../../utils/ApiError';
import { RegisterInput, LoginInput } from './auth.validator';
import * as authRepo from './auth.repository';

const generateToken = (payload: { id: number; username: string; role: Role }): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '1d' });
};

export const registerStudentService = async (input: RegisterInput) => {
  const existingUser = await authRepo.findUserByEmailOrUsername(input.email, input.username);

  if (existingUser) {
    throw new ApiError(
      409,
      existingUser.email === input.email ? 'Email already registered' : 'Username already taken'
    );
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);

  const user = await authRepo.createStudentUser({
    ...input,
    password: hashedPassword,
  });

  const token = generateToken({ id: user.id, username: user.username, role: user.role });

  return {
    token,
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      username: user.username,
      role: user.role,
    },
  };
};

export const loginUserService = async (input: LoginInput) => {
  const user = await authRepo.findUserByUsername(input.username);

  if (!user) {
    throw new ApiError(401, 'Invalid username or password');
  }

  const isPasswordValid = await bcrypt.compare(input.password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid username or password');
  }

  const token = generateToken({ id: user.id, username: user.username, role: user.role });

  return {
    token,
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      username: user.username,
      role: user.role,
    },
  };
};

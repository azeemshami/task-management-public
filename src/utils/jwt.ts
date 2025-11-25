import jwt, { Secret, SignOptions } from "jsonwebtoken";
import type { StringValue } from "ms";
import { config } from "../config/env";

const jwtSecret: Secret = config.jwtSecret;
const signOptions: SignOptions = {
  expiresIn: config.jwtExpiresIn as StringValue,
};

export const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, jwtSecret, signOptions);
};

export const verifyToken = (token: string): { userId: string } => {
  return jwt.verify(token, jwtSecret) as { userId: string };
};


import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const credentialLogin = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.credentialLogin(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};
const loginWithGoogle = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.loginWithGoogle(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};

export const AuthController = {
  credentialLogin,
  loginWithGoogle,
};

import bcrypt from "bcrypt";
import { User } from "../users/entities/user.entity";
import { generateToken } from "../shared/utils/jwt.util";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";

export async function registerUser(input: RegisterDto) {
  const { email, firstName, lastName, password } = input;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return {
      status: 409 as const,
      body: {
        success: false,
        message: "Email already in use",
      },
    };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    email,
    firstName,
    lastName,
    password: hashedPassword,
  });

  return {
    status: 201 as const,
    body: {
      success: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    },
  };
}

export async function loginUser(input: LoginDto) {
  const { email, password } = input;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return {
      status: 401 as const,
      body: {
        success: false,
        message: "Invalid credentials.",
      },
    };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return {
      status: 401 as const,
      body: {
        success: false,
        message: "Invalid credentials.",
      },
    };
  }

  const token = generateToken({
    userId: user._id,
  });

  return {
    status: 200 as const,
    body: {
      success: true,
      message: "Login successful",
      accessToken: token,
      userDetails: user,
    },
  };
}

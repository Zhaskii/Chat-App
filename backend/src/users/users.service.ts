import { User } from "./entities/user.entity";
import { UpdateUserDto } from "./dto/update-user.dto";

export async function findAllUsers() {
  return User.find();
}

export async function findUserById(id: string) {
  return User.findById(id);
}

export async function updateUser(id: string, updateData: UpdateUserDto) {
  if (updateData.email) {
    const existingUser = await User.findOne({
      email: updateData.email,
      _id: { $ne: id },
    });

    if (existingUser) {
      return {
        status: 409 as const,
        body: {
          success: false,
          message: "Email already in use",
        },
      };
    }
  }

  const user = await User.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true, runValidators: true },
  ).select("-password");

  if (!user) {
    return {
      status: 404 as const,
      body: {
        success: false,
        message: "User not found",
      },
    };
  }

  return {
    status: 200 as const,
    body: {
      success: true,
      message: "User updated successfully",
      data: user,
    },
  };
}

export async function deleteUser(id: string) {
  const user = await User.findByIdAndDelete(id);

  if (!user) {
    return {
      status: 404 as const,
      body: {
        success: false,
        message: "User not found",
      },
    };
  }

  return {
    status: 200 as const,
    body: {
      success: true,
      message: "User deleted successfully",
      data: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    },
  };
}

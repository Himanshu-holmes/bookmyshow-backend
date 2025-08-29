/**
 * Handles data access for Users.
 */
export interface UserRepository {
  createUser(userData: UserCreateDto): Promise<User>;
  findUserById(id: number): Promise<User | null>;
  findUserByEmail(email: string): Promise<User | null>;
  findAllUsers(): Promise<User[]>;
  updateUser(id: number, userData: UserUpdateDto): Promise<User | null>;
  deleteUser(id: number): Promise<boolean>; // Returns true on success
}

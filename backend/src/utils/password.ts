import * as bcrypt from 'bcrypt';

/**
 * 密码哈希工具类
 */
export class PasswordUtil {
  private static readonly SALT_ROUNDS = 12;

  /**
   * 哈希密码
   */
  public static async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, this.SALT_ROUNDS);
  }

  /**
   * 验证密码
   */
  public static async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }
}
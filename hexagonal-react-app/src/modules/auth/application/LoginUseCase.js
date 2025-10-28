import { Email } from '../domain/Email.js';
import { Password } from '../domain/Password.js';

/**
 * Caso de Uso: Login de Usuario
 * 
 * Propósito: Orquestar el proceso de autenticación de un usuario
 * Valida las credenciales y delega la persistencia al repositorio
 */
export class LoginUseCase {
  /**
   * Constructor del caso de uso
   * @param {AuthRepository} authRepository - Repositorio de autenticación
   */
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  /**
   * Ejecuta el caso de uso de login
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<User>} Usuario autenticado
   * @throws {DomainError} Si los datos no son válidos
   * @throws {Error} Si las credenciales son incorrectas
   */
  async execute(email, password) {
    // Validar los value objects
    const emailVO = new Email(email);
    const passwordVO = new Password(password);

    // Delegar al repositorio la autenticación
    const user = await this.authRepository.login(
      emailVO.toString(),
      passwordVO.toString()
    );

    return user;
  }
}

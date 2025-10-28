import { Email } from '../domain/Email.js';
import { Password } from '../domain/Password.js';

/**
 * Caso de Uso: Registrar Usuario
 * 
 * Propósito: Orquestar el proceso de registro de un nuevo usuario
 */
export class RegisterUseCase {
  /**
   * Constructor del caso de uso
   * @param {AuthRepository} authRepository - Repositorio de autenticación
   */
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  /**
   * Ejecuta el caso de uso de registro
   * @param {Object} userData - Datos del usuario
   * @param {string} userData.email - Email del usuario
   * @param {string} userData.password - Contraseña del usuario
   * @param {string} userData.name - Nombre del usuario
   * @param {string} userData.role - Rol del usuario (opcional)
   * @returns {Promise<User>} Usuario registrado
   */
  async execute(userData) {
    // Validar email y password
    const emailVO = new Email(userData.email);
    const passwordVO = new Password(userData.password);

    // Delegar al repositorio el registro
    const user = await this.authRepository.register({
      ...userData,
      email: emailVO.toString(),
      password: passwordVO.toString(),
    });

    return user;
  }
}

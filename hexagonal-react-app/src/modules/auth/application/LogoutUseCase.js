/**
 * Caso de Uso: Logout de Usuario
 * 
 * Propósito: Orquestar el proceso de cierre de sesión
 */
export class LogoutUseCase {
  /**
   * Constructor del caso de uso
   * @param {AuthRepository} authRepository - Repositorio de autenticación
   */
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  /**
   * Ejecuta el caso de uso de logout
   * @returns {Promise<void>}
   */
  async execute() {
    await this.authRepository.logout();
  }
}

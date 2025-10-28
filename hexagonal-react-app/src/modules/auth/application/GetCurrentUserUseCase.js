/**
 * Caso de Uso: Obtener Usuario Actual
 * 
 * Propósito: Recuperar la información del usuario autenticado
 */
export class GetCurrentUserUseCase {
  /**
   * Constructor del caso de uso
   * @param {AuthRepository} authRepository - Repositorio de autenticación
   */
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  /**
   * Ejecuta el caso de uso para obtener el usuario actual
   * @returns {Promise<User|null>} Usuario actual o null
   */
  async execute() {
    return await this.authRepository.getCurrentUser();
  }
}

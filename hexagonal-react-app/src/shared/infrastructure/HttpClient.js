/**
 * Cliente HTTP genérico para realizar peticiones a APIs
 * 
 * Propósito: Centralizar la lógica de comunicación HTTP y proporcionar
 * un punto único para configurar headers, interceptores, etc.
 */
export class HttpClient {
  /**
   * Constructor del cliente HTTP
   * @param {string} baseURL - URL base de la API
   */
  constructor(baseURL = '') {
    this.baseURL = baseURL;
  }

  /**
   * Realiza una petición GET
   * @param {string} url - Ruta del endpoint
   * @param {Object} options - Opciones adicionales
   * @returns {Promise<any>} Datos de la respuesta
   */
  async get(url, options = {}) {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    return this._handleResponse(response);
  }

  /**
   * Realiza una petición POST
   * @param {string} url - Ruta del endpoint
   * @param {Object} data - Datos a enviar
   * @param {Object} options - Opciones adicionales
   * @returns {Promise<any>} Datos de la respuesta
   */
  async post(url, data, options = {}) {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body: JSON.stringify(data),
      ...options,
    });

    return this._handleResponse(response);
  }

  /**
   * Realiza una petición PUT
   * @param {string} url - Ruta del endpoint
   * @param {Object} data - Datos a actualizar
   * @param {Object} options - Opciones adicionales
   * @returns {Promise<any>} Datos de la respuesta
   */
  async put(url, data, options = {}) {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body: JSON.stringify(data),
      ...options,
    });

    return this._handleResponse(response);
  }

  /**
   * Realiza una petición DELETE
   * @param {string} url - Ruta del endpoint
   * @param {Object} options - Opciones adicionales
   * @returns {Promise<any>} Datos de la respuesta
   */
  async delete(url, options = {}) {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    return this._handleResponse(response);
  }

  /**
   * Maneja la respuesta HTTP y errores
   * @param {Response} response - Respuesta de fetch
   * @returns {Promise<any>} Datos parseados o error
   * @private
   */
  async _handleResponse(response) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP Error: ${response.status}`);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return response.json();
    }

    return response.text();
  }
}

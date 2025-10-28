/**
 * Ejemplo de Test para LoginUseCase
 * 
 * Este archivo demuestra cómo la Arquitectura Hexagonal facilita el testing
 * al permitir usar mocks de los repositorios sin necesidad de React o infraestructura real.
 * 
 * Para ejecutar: npm test (requiere configurar vitest)
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { LoginUseCase } from '../modules/auth/application/LoginUseCase.js';
import { User } from '../modules/auth/domain/User.js';

/**
 * Mock del AuthRepository para testing
 * Implementa el puerto sin necesidad de persistencia real
 */
class AuthRepositoryMock {
  constructor() {
    this.users = [
      {
        id: '1',
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
        role: 'student',
      },
    ];
  }

  async login(email, password) {
    const userData = this.users.find(
      (u) => u.email === email && u.password === password
    );

    if (!userData) {
      throw new Error('Credenciales inválidas');
    }

    return User.fromObject(userData);
  }
}

describe('LoginUseCase', () => {
  let loginUseCase;
  let authRepository;

  beforeEach(() => {
    authRepository = new AuthRepositoryMock();
    loginUseCase = new LoginUseCase(authRepository);
  });

  it('debe autenticar un usuario con credenciales válidas', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';

    // Act
    const user = await loginUseCase.execute(email, password);

    // Assert
    expect(user).toBeInstanceOf(User);
    expect(user.email).toBe(email);
    expect(user.name).toBe('Test User');
  });

  it('debe lanzar error con credenciales inválidas', async () => {
    // Arrange
    const email = 'wrong@example.com';
    const password = 'wrongpassword';

    // Act & Assert
    await expect(loginUseCase.execute(email, password)).rejects.toThrow(
      'Credenciales inválidas'
    );
  });

  it('debe validar el formato del email', async () => {
    // Arrange
    const invalidEmail = 'not-an-email';
    const password = 'password123';

    // Act & Assert
    await expect(loginUseCase.execute(invalidEmail, password)).rejects.toThrow(
      'El formato del email no es válido'
    );
  });

  it('debe validar que el password tenga mínimo 6 caracteres', async () => {
    // Arrange
    const email = 'test@example.com';
    const shortPassword = '123';

    // Act & Assert
    await expect(loginUseCase.execute(email, shortPassword)).rejects.toThrow(
      'La contraseña debe tener al menos 6 caracteres'
    );
  });
});

/**
 * Ejemplo de Test para Course Entity
 */
import { Course } from '../modules/courses/domain/Course.js';

describe('Course Entity', () => {
  it('debe crear un curso correctamente', () => {
    // Arrange & Act
    const course = new Course({
      id: '1',
      title: 'Test Course',
      description: 'Test Description',
      instructor: 'Test Instructor',
      duration: 10,
      price: 99.99,
      category: 'Programming',
    });

    // Assert
    expect(course.id).toBe('1');
    expect(course.title).toBe('Test Course');
    expect(course.price).toBe(99.99);
  });

  it('debe identificar cursos gratuitos', () => {
    // Arrange
    const freeCourse = new Course({
      id: '1',
      title: 'Free Course',
      description: 'Test',
      instructor: 'Test',
      duration: 10,
      price: 0,
      category: 'Test',
    });

    const paidCourse = new Course({
      id: '2',
      title: 'Paid Course',
      description: 'Test',
      instructor: 'Test',
      duration: 10,
      price: 99.99,
      category: 'Test',
    });

    // Act & Assert
    expect(freeCourse.isFree()).toBe(true);
    expect(paidCourse.isFree()).toBe(false);
  });

  it('debe convertir a objeto plano y viceversa', () => {
    // Arrange
    const courseData = {
      id: '1',
      title: 'Test Course',
      description: 'Description',
      instructor: 'Instructor',
      duration: 20,
      level: 'intermediate',
      price: 49.99,
      category: 'Test',
      imageUrl: 'http://example.com/image.jpg',
      isPublished: true,
    };

    // Act
    const course = Course.fromObject(courseData);
    const plainObject = course.toObject();

    // Assert
    expect(plainObject).toEqual(courseData);
  });
});

/**
 * Ventajas del Testing con Arquitectura Hexagonal:
 * 
 * 1. ✅ No necesitas React para testear la lógica de negocio
 * 2. ✅ Los mocks de repositorios son simples clases JavaScript
 * 3. ✅ Cada capa se puede testear independientemente
 * 4. ✅ Tests rápidos porque no hay dependencias externas
 * 5. ✅ Fácil agregar tests de integración con adaptadores reales
 */

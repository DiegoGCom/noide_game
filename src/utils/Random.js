 export class Random {
  /**
   * Genera un número entero aleatorio entre min (incluido) y max (incluido).
   * @param {number} min - Límite inferior del rango.
   * @param {number} max - Límite superior del rango.
   * @returns {number} Número aleatorio en el rango [min, max].
   */
  static getRandomInRange(min, max) {
    // Validación básica
    if (typeof min !== 'number' || typeof max !== 'number') {
      throw new Error('Los parámetros deben ser números');
    }
    if (min > max) {
      [min, max] = [max, min]; // Intercambia valores si min > max (opcional)
    }

    // Usamos crypto.getRandomValues() si está disponible (más seguro que Math.random())
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const range = max - min + 1;
      const randomBuffer = new Uint32Array(1);
      crypto.getRandomValues(randomBuffer);
      return min + (randomBuffer[0] % range);
    }

    // Fallback a Math.random() para entornos sin crypto (ej: Node.js antiguo)
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
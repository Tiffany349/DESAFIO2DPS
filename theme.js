// theme.js

export const colors = {
  background: '#000000',       // Fondo negro inspirado en UI universitaria
  textPrimary: '#FFFFFF',      // Texto principal blanco
  textSecondary: '#CCCCCC',    // Texto secundario gris claro
  border: '#444444',           // Bordes discretos
  primary: '#1E90FF',          // Azul vibrante para botones principales
  secondary: '#32CD32',        // Verde para acciones secundarias
  danger: '#FF0000',           // Rojo para eliminar
  warning: '#FFA500',          // Naranja para editar
};

export const typography = {
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  body: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
};

export const buttonStyles = {
  base: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  danger: {
    backgroundColor: colors.danger,
  },
  warning: {
    backgroundColor: colors.warning,
  },
};

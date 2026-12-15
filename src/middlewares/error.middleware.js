
const errorMiddleware = (error, req, res, next) => {
    console.error('Error:', error);

    // Registro duplicado
    if (error.code === '23505') {
        return res.status(409).json({
            success: false,
            message: 'El registro ya existe. Verifica los datos ingresados.'
        });
    }

    // Violación de clave foránea
    if (error.code === '23503') {
        return res.status(409).json({
            success: false,
            message: 'No se puede realizar la operación porque existen registros relacionados.'
        });
    }

    // Campo obligatorio nulo
    if (error.code === '23502') {
        return res.status(400).json({
            success: false,
            message: 'Falta completar un campo obligatorio.'
        });
    }

    // Datos inválidos
    if (error.code === '22P02') {
        return res.status(400).json({
            success: false,
            message: 'Los datos enviados tienen un formato inválido.'
        });
    }

    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.statusCode
            ? error.message
            : 'Error interno del servidor'
    });
};

module.exports = errorMiddleware;

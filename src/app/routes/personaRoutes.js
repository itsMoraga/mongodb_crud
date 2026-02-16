const express = require('express');
const router = express.Router();
const personaController = require('../controllers/personaController');
const { body } = require('express-validator');

//Rutas CRUD
router.post('/personas', [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('edad').isInt({ min: 0 }).withMessage('La edad debe ser un número entero positivo'),
    body('email').isEmail().withMessage('El email debe ser válido'),
], personaController.createPersona);

router.get('/personas', personaController.getAllPersonas);
router.get('/personas/:id', personaController.getPersonaById);
router.put('/personas/:id', [
    body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
    body('edad').optional().isInt({ min: 0 }).withMessage('La edad debe ser un número entero positivo'),
    body('email').optional().isEmail().withMessage('El email debe ser válido'),
], personaController.updatePersona);
router.delete('/personas/:id', personaController.deletePersona);    

module.exports = router;


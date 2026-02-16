const Persona = require('../../domain/models/personaModel');
const {validationResult} = require('express-validator');

exports.createPersona = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const persona = new Persona (req.body);
        await persona.save();
        res.status(201).json(persona);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear la persona', error });
    }   
};  

exports.getAllPersonas = async (req, res) => {
    try {
        const personas = await Persona.find();
        res.json(personas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las personas', error });
    }   
};

exports.getPersonaById = async (req, res) => {
    try {
        const persona = await Persona.findById(req.params.id);
        if (!persona) {
            return res.status(404).json({ message: 'Persona no encontrada' });
        }
        res.json(persona);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener la persona', error });
    }
};  

exports.updatePersona = async (req, res) => {
    const errors = validateResult(req);     
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }   
    try {
        const persona = await Persona.findByIdAndUpdate(req
.params.id, req.body, { new: true, runValidators: true });
        if (!persona) {
            return res.status(404).json({ message: 'Persona no encontrada' });
        }
        res.json(persona);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la persona', error });
    }
};

exports.deletePersona = async (req, res) => {
    try {
        const persona = await Persona.findByIdAndDelete(req.params.id);
        if (!persona) {
            return res.status(404).json({ message: 'Persona no encontrada' });
        }
        res.json({ message: 'Persona eliminada' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la persona', error });
    }
};


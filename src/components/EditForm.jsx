import React, { useState } from 'react';
import { FaSave, FaTimes } from 'react-icons/fa';

const CATEGORIES = ['Comida', 'Transporte', 'Vivienda', 'Entretenimiento', 'Otros'];

function EditForm({ expense, onSave, onCancel }) {
  // Inicializa el estado con los valores del gasto que se está editando
    const [description, setDescription] = useState(expense.description);
    const [category, setCategory] = useState(expense.category);
  // Asegurarse de que el monto es un string para el input
    const [amount, setAmount] = useState(String(expense.amount)); 
    const [date, setDate] = useState(expense.date);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!description.trim() || !amount || !date) {
            setError('Todos los campos son obligatorios.');
            return;
        }
    
        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount) || numericAmount <= 0) {
            setError('El monto debe ser un número positivo válido.');
            return;
        }

        onSave({
            id: expense.id, // Es crucial mantener el ID original
            description,
            category,
            amount: numericAmount.toFixed(2),
            date,
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}

            {/* Campos del formulario: Descripción, Categoría, Monto, Fecha (igual que ExpenseForm) */}
            <div className="mb-3">
                <label htmlFor="editDescription" className="form-label">Descripción</label>
                <input type="text" className="form-control" id="editDescription" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div className="mb-3">
                <label htmlFor="editCategory" className="form-label">Categoría</label>
                <select className="form-select" id="editCategory" value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
                </select>
            </div>

            <div className="mb-3">
                <label htmlFor="editAmount" className="form-label">Monto ($)</label>
                <input type="number" step="0.01" className="form-control" id="editAmount" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>

            <div className="mb-3">
                <label htmlFor="editDate" className="form-label">Fecha</label>
                <input type="date" className="form-control" id="editDate" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>

            <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-success me-2 flex-grow-1">
                    <FaSave className="me-2" /> Guardar
                </button>
                <button type="button" className="btn btn-secondary flex-grow-1" onClick={onCancel}>
                    <FaTimes className="me-2" /> Cancelar
                </button>
            </div>
        </form>
    );
}

export default EditForm;
import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa'; // Icono de react-icons

const CATEGORIES = ['Comida', 'Transporte', 'Vivienda', 'Entretenimiento', 'Otros'];

function ExpenseForm({ onAddExpense }) {
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // **Validación de Campos (Requerimiento)**
        if (!description.trim() || !amount || !date) {
            setError('Todos los campos (Descripción, Monto y Fecha) son obligatorios.');
            return;
        }
    
        // Validación de Monto (debe ser un número válido)
        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount) || numericAmount <= 0) {
            setError('El monto debe ser un número positivo válido.');
            return;
        }

        // Llama a la función que agregará el gasto al estado en App.jsx
        onAddExpense({
            description,
            category,
            amount: numericAmount.toFixed(2), // Almacenar con 2 decimales
            date,
        });

        // Resetear el formulario
        setDescription('');
        setAmount('');
        setDate('');
        setCategory(CATEGORIES[0]);
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}

            {/* Campo: Descripción */}
            <div className="mb-3">
                <label htmlFor="description" className="form-label">Descripción</label>
                <input
                    type="text"
                    className="form-control"
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ej: Café de la mañana"
                />
            </div>

            {/* Campo: Categoría */}
            <div className="mb-3">
                <label htmlFor="category" className="form-label">Categoría</label>
                <select
                    className="form-select"
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {/* Campo: Monto */}
            <div className="mb-3">
                <label htmlFor="amount" className="form-label">Monto ($)</label>
                <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    id="amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Ej: 4.50"
                />
            </div>

            {/* Campo: Fecha */}
            <div className="mb-3">
                <label htmlFor="date" className="form-label">Fecha</label>
                <input
                    type="date"
                    className="form-control"
                    id="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </div>

            <button type="submit" className="btn btn-primary w-100 btn-lg">
                <FaPlus className="me-2" /> Agregar Gasto
            </button>
        </form>
    );
}

export default ExpenseForm;
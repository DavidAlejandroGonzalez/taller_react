import React from 'react';
import { FaTrashAlt, FaEdit } from 'react-icons/fa'; // Importar FaEdit

// Recibir onStartEdit como prop
function ExpenseList({ expenses, onDeleteExpense, onStartEdit }) {
    if (expenses.length === 0) {
        return (
            <div className="alert alert-warning text-center">
                No hay gastos registrados aún. ¡Agrega uno!
            </div>
        );
    }
    const getCategoryColor = (category) => {
        switch (category) {
        case 'Comida': return 'danger'; 
        case 'Transporte': return 'warning'; 
        case 'Vivienda': return 'success'; 
        case 'Entretenimiento': return 'info'; 
        default: return 'secondary'; 
    }
};

    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>Descripción</th>
                        <th>Categoría</th>
                        <th>Fecha</th>
                        <th className="text-end">Monto</th>
                        <th className="text-center">Acciones</th> {/* Columna de Acciones */}
                    </tr>
                </thead>
                <tbody>
                    {expenses.map((expense) => (
                        <tr key={expense.id}>
                            <td>{expense.description}</td>
                            <td><span className={`badge bg-${getCategoryColor(expense.category)}`}>{expense.category}</span></td>
                            <td>{expense.date}</td>
                            <td className="text-end fw-bold text-danger">${expense.amount}</td>
                            <td className="text-center" style={{ width: '120px' }}>
                                {/* Botón de Editar */}
                                <button 
                                    className="btn btn-sm btn-outline-info me-2" 
                                    onClick={() => onStartEdit(expense.id)}
                                    aria-label={`Editar ${expense.description}`}
                                >
                                    <FaEdit /> 
                                </button>
                                {/* Botón de Eliminar */}
                                <button 
                                    className="btn btn-sm btn-outline-danger" 
                                    onClick={() => onDeleteExpense(expense.id)}
                                    aria-label={`Eliminar ${expense.description}`}
                                >
                                    <FaTrashAlt />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ExpenseList;
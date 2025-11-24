import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import EditForm from './components/EditForm'; // Necesitas crear este componente
import { getExpensesFromStorage, saveExpensesToStorage } from './utils/localStorage'; // Necesitas crear este archivo

function App() {
    
    // 1. Estados principales
    const [expenses, setExpenses] = useState(getExpensesFromStorage());
    const [editingId, setEditingId] = useState(null); 
    const [sortBy, setSortBy] = useState('date'); // Estado para ordenación

    // 2. Efecto para guardar en LocalStorage cada vez que 'expenses' cambia
    useEffect(() => {
        saveExpensesToStorage(expenses);
    }, [expenses]); 

    

    // CREATE: Agregar un nuevo gasto
    const addExpense = (newExpense) => {
        setExpenses((prevExpenses) => [
            ...prevExpenses,
            { 
            ...newExpense, 
            id: Date.now(), // ID único
            isCompleted: false, 
            }
        ]);
    };

    // DELETE: Eliminar un gasto
    const deleteExpense = (id) => {
        setExpenses((prevExpenses) => prevExpenses.filter(expense => expense.id !== id));
    };

    // UPDATE (Start): Iniciar edición
    const startEdit = (id) => {
        setEditingId(id);
    };

    // UPDATE (Save): Guardar el gasto editado
    const saveEditedExpense = (editedExpense) => {
        setExpenses((prevExpenses) =>
            prevExpenses.map((expense) => 
                expense.id === editedExpense.id ? editedExpense : expense
            )
        );
        setEditingId(null); // Salir del modo edición
    };

    

    // Encontrar el gasto actual que se está editando
    const expenseToEdit = expenses.find(exp => exp.id === editingId);

    // Calcular el total gastado
    const totalSpent = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);

    // Aplicar la lógica de ordenamiento a una copia de los gastos
    const sortedExpenses = [...expenses].sort((a, b) => {
        if (sortBy === 'amount') {
            return parseFloat(b.amount) - parseFloat(a.amount); 
        }
        if (sortBy === 'date') {
            return new Date(b.date) - new Date(a.date);
        }
        if (sortBy === 'description') {
            return a.description.localeCompare(b.description);
        }
        return 0;
    });

    // 5. Renderizado de la Interfaz
    return (
        <div className="container mt-5 p-4 bg-white rounded shadow-lg">
            <h1 className="text-center mb-4 text-primary display-4 fw-bold">💰 Seguimiento de Gastos</h1>
            <div className="row">
        
                {/* Columna del Formulario (ocupa 4/12 en escritorio) */}
                <div className="col-md-4">
                    <div className="card shadow p-3 mb-4">
                        {/* Mostrar Formulario de Edición si hay un gasto seleccionado, sino el Formulario de Agregar */}
                        {expenseToEdit ? (
                            <>
                                <h5 className="card-title">Editar Gasto</h5>
                                <EditForm 
                                    expense={expenseToEdit} 
                                    onSave={saveEditedExpense} 
                                    onCancel={() => setEditingId(null)}
                                />  
                            </>
                        ) : (
                            <>
                                <h5 className="card-title">Agregar Nuevo Gasto</h5>
                                <ExpenseForm onAddExpense={addExpense} />
                            </>
                        )}
                    </div>
                </div>

                
                <div className="col-md-8">
                    <div className="alert alert-info text-center py-3 bg-gradient border-0 text-dark">
                        <h4 className='mb-0'>
                            Total Gastado:<span className="text-danger">${totalSpent.toFixed(2)}</span>
                        </h4>
                    </div>

                    {/* CONTROL DE ORDENACIÓN */}
                    <div className="d-flex justify-content-end align-items-center mb-3">
                        <label htmlFor="sortBy" className="me-2 text-nowrap">Ordenar por:</label>
                        <select 
                            id="sortBy" 
                            className="form-select form-select-sm w-auto"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="date">Fecha (Reciente)</option>
                            <option value="amount">Monto (Mayor)</option>
                            <option value="description">Descripción (A-Z)</option>
                        </select>
                    </div>
                    {/* FIN CONTROL DE ORDENACIÓN */}

                    <ExpenseList 
                        expenses={sortedExpenses} // Usar la lista ORDENADA
                        onDeleteExpense={deleteExpense} 
                        onStartEdit={startEdit} // Función para iniciar la edición
                    />
                </div>
            </div>
        </div>
    );
    
}

export default App;
const KEY = 'expense-tracker-data'; // Clave única para guardar en LocalStorage

// Función para obtener los gastos del LocalStorage
export const getExpensesFromStorage = () => {
    try {
        const serializedState = localStorage.getItem(KEY);
        if (serializedState === null) {
            return []; // Si no hay datos, retorna un array vacío
        }
        // Convertir el JSON de vuelta a un objeto JavaScript
        return JSON.parse(serializedState);
    } catch (err) {
        console.error("Error cargando el estado:", err);
        return [];
    }
};

// Función para guardar los gastos en el LocalStorage
export const saveExpensesToStorage = (expenses) => {
    try {
        // Convertir el objeto JavaScript a una cadena JSON
        const serializedState = JSON.stringify(expenses);
        localStorage.setItem(KEY, serializedState);
    } catch (err) {
        console.error("Error guardando el estado:", err);
    }
};
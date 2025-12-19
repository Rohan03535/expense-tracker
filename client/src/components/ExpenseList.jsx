import API from '../api/axios';

function ExpenseList({ expenses, onDelete }) {
    const handleDelete = async (id) => {
        try {
            await API.delete(`/expenses/${id}`);
            onDelete(id);
        } catch (err) {
            console.error(err);
            alert('Failed to delete expense');
        }
    };

    return (
        <div className="glass-card">
            <h3 style={{ marginBottom: '1rem' }}>History</h3>
            {expenses.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No transactions yet.</p> : (
                <ul style={{ listStyle: 'none' }}>
                    {expenses.map((expense) => (
                        <li key={expense._id} style={{
                            background: 'rgba(0,0,0,0.2)',
                            marginBottom: '0.5rem',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            borderRight: `5px solid ${expense.type === 'income' ? 'var(--success)' : 'var(--danger)'}`
                        }}>
                            <div>
                                <span style={{ fontWeight: '600' }}>{expense.text}</span>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    {new Date(expense.createdAt).toLocaleDateString()}
                                    {expense.category && ` • ${expense.category}`}
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ color: expense.type === 'income' ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold' }}>
                                    {expense.type === 'income' ? '+' : '-'}₹{Math.abs(expense.amount).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => handleDelete(expense._id)}
                                    style={{ background: 'transparent', color: 'var(--text-muted)', fontSize: '1.2rem', padding: '0.5rem' }}
                                    title="Delete"
                                >
                                    x
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ExpenseList;

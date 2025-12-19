import { useState } from 'react';
import API from '../api/axios';

function ExpenseForm({ onAdd }) {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [type, setType] = useState('expense'); // Default to expense

    const onSubmit = async (e) => {
        e.preventDefault();

        if (amount <= 0) {
            alert('Amount must be positive');
            return;
        }

        try {
            const response = await API.post('/expenses', {
                text,
                amount: Number(amount),
                category,
                type
            });
            onAdd(response.data);
            setText('');
            setAmount('');
            setCategory('');
        } catch (err) {
            console.error(err);
            alert('Failed to add expense');
        }
    };

    return (
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Add New Transaction</h3>
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        className="form-input"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Description (e.g., Salary, Rent)"
                        required
                    />
                </div>
                <div className="form-group">
                    <input
                        type="number"
                        className="form-input"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Amount"
                        required
                    />
                </div>
                <div className="form-group">
                    <input
                        type="text"
                        className="form-input"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder="Category (e.g., Food, Travel)"
                    />
                </div>
                <div className="form-group">
                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
                        <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input
                                type="radio"
                                name="type"
                                value="expense"
                                checked={type === 'expense'}
                                onChange={(e) => setType(e.target.value)}
                                style={{ accentColor: 'var(--danger)' }}
                            /> Expense
                        </label>
                        <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input
                                type="radio"
                                name="type"
                                value="income"
                                checked={type === 'income'}
                                onChange={(e) => setType(e.target.value)}
                                style={{ accentColor: 'var(--success)' }}
                            /> Income
                        </label>
                    </div>
                </div>
                <button className="btn btn-primary btn-block">Add Transaction</button>
            </form>
        </div>
    );
}

export default ExpenseForm;

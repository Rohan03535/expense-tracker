import { useEffect, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import API from '../api/axios';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      const fetchExpenses = async () => {
        try {
          const res = await API.get('/expenses');
          setExpenses(res.data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchExpenses();
    }
  }, [user, navigate]);

  const onAddExpense = (newExpense) => {
    setExpenses([...expenses, newExpense]);
  };

  const onDeleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense._id !== id));
  };

  const calculateBalance = () => {
    return expenses.reduce((acc, item) => (item.type === 'income' ? acc + item.amount : acc - item.amount), 0).toFixed(2);
  };

  const calculateIncome = () => {
    return expenses
      .filter((item) => item.type === 'income')
      .reduce((acc, item) => acc + item.amount, 0)
      .toFixed(2);
  };

  const calculateExpense = () => {
    return (
      expenses
        .filter((item) => item.type === 'expense')
        .reduce((acc, item) => acc + item.amount, 0) * 1  // Originally * -1 but logic above subtracts
    ).toFixed(2);
  };


  if (!user) return null;

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="header">
        <h1 className="logo">ExpenseTracker</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span>Welcome, {user && user.name}</span>
          <button onClick={logout} className="btn" style={{ background: 'rgba(255,255,255,0.1)' }}>Logout</button>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginBottom: '2rem' }}>
        {/* Balance Cards */}
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <h4>Your Balance</h4>
          <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>₹{calculateBalance()}</h1>
        </div>
        <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <h4>Income</h4>
            <p style={{ color: 'var(--success)', fontSize: '1.5rem', fontWeight: 'bold' }}>+₹{calculateIncome()}</p>
          </div>
          <div style={{ width: '1px', height: '50px', background: 'rgba(255,255,255,0.1)' }}></div>
          <div style={{ textAlign: 'center' }}>
            <h4>Expense</h4>
            <p style={{ color: 'var(--danger)', fontSize: '1.5rem', fontWeight: 'bold' }}>-₹{calculateExpense()}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
        <ExpenseForm onAdd={onAddExpense} />
        <ExpenseList expenses={expenses} onDelete={onDeleteExpense} />
      </div>
    </div>
  );
}

export default Dashboard;

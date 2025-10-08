import React, { useState } from 'react';
import './App.css'; 

function App() {
    // 1. STATE: Tüm görevleri tutar. Her görev bir nesnedir.
    const [todos, setTodos] = useState([]);
    
    // 2. STATE: Kullanıcının input alanına girdiği yeni görevi tutar.
    const [newTodo, setNewTodo] = useState('');

    // Görev Ekleme Fonksiyonu
    const handleAddTodo = (e) => {
        e.preventDefault(); // Formun yeniden yüklenmesini engeller

        if (newTodo.trim() === '') return; // Boş girişleri engelle

        const newEntry = {
            id: Date.now(), // Benzersiz bir kimlik (id) oluşturur
            text: newTodo,
            completed: false,
        };

        // Mevcut listeye yeni görevi ekler
        setTodos([...todos, newEntry]); 
        setNewTodo(''); // Input alanını temizler
    };

    // Görev Tamamlandı/Tamamlanmadı Durumunu Değiştirme
    const handleToggleComplete = (id) => {
        setTodos(
            todos.map(todo =>
                // Eğer id eşleşirse, 'completed' durumunu tersine çevir
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    // Görev Silme Fonksiyonu
    const handleDeleteTodo = (id) => {
        // id'si silinmek istenen görevle EŞLEŞMEYENLERİ filtreleyerek yeni listeyi oluşturur.
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div className="todo-container">
            <h1>Yapılacaklar Listesi</h1>
            
            {/* 1. GÖREV EKLEME FORMU */}
            <form onSubmit={handleAddTodo} className="todo-form">
                <input
                    type="text"
                    placeholder="Yeni görev ekle..."
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                />
                <button type="submit">Ekle</button>
            </form>

            {/* 2. GÖREV LİSTESİ */}
            <div className="todo-list-wrapper">
                {todos.length === 0 ? (
                    <p className="empty-message">Harika! Hiç görev kalmamış.</p>
                ) : (
                    <ul className="todo-list">
                        {/* map ile tüm görevleri listeleriz */}
                        {todos.map(todo => (
                            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                                <span 
                                    onClick={() => handleToggleComplete(todo.id)}
                                    className="todo-text"
                                >
                                    {todo.text}
                                </span>
                                <button onClick={() => handleDeleteTodo(todo.id)} className="delete-btn">
                                    Sil
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default App;
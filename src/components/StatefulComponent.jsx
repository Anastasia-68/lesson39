import React, { useState } from 'react';
import StatelessComponent from './StatelessComponent';

const StatefulComponent = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const reset = () => setCount(0);

  return (
    <div style={{ border: '2px solid #646cff', padding: '20px' }}>
      <h2>Я — Stateful компонент (Умный)</h2>
      <p>Я содержу логику и передаю состояние вниз через пропсы.</p>
      
      <button onClick={increment}>Увеличить счет</button>
      <button onClick={reset} style={{ marginLeft: '10px' }}>Сброс</button>

      {/* Передаем состояние в Stateless компонент */}
      <StatelessComponent title="Данные от родителя" count={count} />
    </div>
  );
};

export default StatefulComponent;
import React from 'react';

const StatelessComponent = ({ title, count }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h3>Я — Stateless компонент</h3>
      <p>Заголовок из пропсов: <strong>{title}</strong></p>
      <p>Текущий счет: {count}</p>
    </div>
  );
};

export default StatelessComponent;
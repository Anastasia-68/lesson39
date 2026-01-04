import StatefulComponent from './components/StatefulComponent';
import ClassComponent from './components/ClassComponent'; 
import './App.css';

function App() {
  return (
    <div className="App">
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>React: Stateful vs Stateless</h1>
        <p>Демонстрация работы с состоянием и пропсами</p>
      </header>

      <main>
        <section>
          <StatefulComponent />
        </section>

        <hr style={{ margin: '40px 0', opacity: 0.2 }} />

        <section style={{ textAlign: 'center' }}>
          <h2>Дополнительное задание</h2>
          <ClassComponent />
        </section>
      </main>

      <footer style={{ marginTop: '50px', textAlign: 'center', fontSize: '0.8em' }}>
        <p>© 2026 — Учебный проект по React</p>
      </footer>
    </div>
  );
}

export default App;
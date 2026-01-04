import React, { Component } from 'react';

class ClassComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div style={{ marginTop: '20px', color: 'gray', border: '1px dashed' }}>
        <h3>Class-based Component</h3>
        <p>Счет: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Увеличить (Class)
        </button>
      </div>
    );
  }
}
export default ClassComponent;
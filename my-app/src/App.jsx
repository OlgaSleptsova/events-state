import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './App.css';
import Portfolio from './components/portfolio';
import projects from './data/project';

export default function App() {
  return (
    <Portfolio list={projects} />
  )
}




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);




import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Placeholder from './pages/Placeholder';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          
          {/* Существующие заглушки */}
          <Route path="studio" element={<Placeholder title="Студия" />} />
          <Route path="projects" element={<Placeholder title="Проекты" />} />
          <Route path="approach" element={<Placeholder title="Подход" />} />
          <Route path="team" element={<Placeholder title="Команда" />} />
          <Route path="notes" element={<Placeholder title="Заметки" />} />
          <Route path="contact" element={<Placeholder title="Написать" />} />

        
          <Route path="books/:bookId/editor" element={<Placeholder title="Редактор книги" />} />
          
          {/* Или добавьте "звездочку" для обработки всех неизвестных страниц (Страница 404) */}
          <Route path="*" element={<Placeholder title="404 - Страница не найдена" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { CategoryPosts } from './pages/CategoryPosts';
import { Announcements } from './pages/Announcements';
import { PostDetail } from './pages/PostDetails';
import { AnnouncementDetail } from './pages/AnnouncementDetail';
import { Layout } from './components/layout/Layout';





function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path='' element={<Layout>
            <Home />
          </Layout>} />
          <Route path='/home' element={<Layout>
            <Home />
          </Layout>} />
          <Route path='/categorie/:slug' element={
            <Layout>
              <CategoryPosts />
            </Layout>
          } />
          <Route path='/annonces' element={
            <Layout>
              <Announcements />
            </Layout>
          } />
          <Route path='/annonce/:slug' element={
            <Layout>
              <AnnouncementDetail />
            </Layout>
          } />
          <Route path='/article/:slug' element={
            <Layout>
              <PostDetail />
            </Layout>
          } />
          
        </Routes>
    </BrowserRouter>
  );
}

export default App;

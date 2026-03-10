import './App.css'
import ToastProvider from './components/common/toastProvider';
import Navbar from './components/layout/Navbar'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <>
      <div className='bg-gray-100 min-h-screen text-black dark:bg-gray-900 dark:text-white transition-colors duration-300'>
        <Navbar />
        <AppRoutes />
        <ToastProvider />
      </div>
    </>
  );
};

export default App;

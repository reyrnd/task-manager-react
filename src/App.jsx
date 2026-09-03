// import './App.css'
// import LoginForm from '@/components/LoginForm'
// import RegisterForm from '@/components/RegisterForm'
// import AppLayout from '@/components/AppLayout'
// import { useState } from 'react'
// import { GooeyToaster } from 'goey-toast'
// import { pageRegistry } from '@/config/pages';

// function App() {
//   const [token, setToken] = useState(() => localStorage.getItem('token'));
//   const [isRegisterOpen, setIsRegisterOpen] = useState(false);
//   const [activePage, setActivePage] = useState('tasks');

//   const handleRegisterSuccess = () => {
//     setIsRegisterOpen(false);
//   };

//   const handleLoginSuccess = (token) => {
//     setToken(token);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     setToken(null);
//   };

//   // Render the active page content
//   const renderPage = () => {
//     const page = pageRegistry[activePage] || pageRegistry['tasks-all'];
//     const PageComponent = page.component;

//     return <PageComponent onAuthError={handleLogout} label={page.label} icon={page.icon} />;
//   };

//   return (
//     <>
//       <GooeyToaster position="top-right" />
//       {!token && !isRegisterOpen ? (
//         <LoginForm
//           onLoginSuccess={handleLoginSuccess}
//           onRegister={() => setIsRegisterOpen(true)}
//         />
//       ) : !token && isRegisterOpen ? (
//         <RegisterForm
//           onRegisterSuccess={handleRegisterSuccess}
//           onLogin={() => setIsRegisterOpen(false)}
//         />
//       ) : (
//         <AppLayout
//           onLogout={handleLogout}
//           activePage={activePage}
//           onNavigate={setActivePage}
//         >
//           {renderPage()}
//         </AppLayout>
//       )}
//     </>
//   )
// }

// export default App

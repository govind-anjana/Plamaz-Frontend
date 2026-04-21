import { Provider } from 'react-redux';
import { store } from '../store/store';
// import store from '../store';
// import { setupApiInterceptors } from '../api';
// import { logout } from '../features/auth/authSlice';

export default function Providers({ children }) {
  

  return <Provider store={store}>{children}</Provider>;
}
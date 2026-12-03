import { useContext } from 'react';
import SocketContext from './socketContextValue';

export function useSocket() {
  return useContext(SocketContext);
}

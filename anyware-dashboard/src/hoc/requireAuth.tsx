import React from 'react';
import type { ComponentType } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

function requireAuth<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P> {
  const AuthenticatedComponent: React.FC<P> = (props) => {
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    if (!isAuthenticated) {
      return <Navigate to="/" replace />;
    }

    return <WrappedComponent {...props} />;
  };

  AuthenticatedComponent.displayName = `RequireAuth(${
    WrappedComponent.displayName || WrappedComponent.name || 'Component'
  })`;

  return AuthenticatedComponent;
}

export default requireAuth;


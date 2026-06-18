import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NotificationsPage from '../pages/NotificationsPage';
import PriorityNotificationsPage from '../pages/PriorityNotificationsPage';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<NotificationsPage />} />
      <Route path="/priority" element={<PriorityNotificationsPage />} />
      {/* Fallback route redirection */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

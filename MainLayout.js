import React from 'react';

const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-red-900 text-white p-4">Sidebar</aside>
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
};

export default MainLayout;

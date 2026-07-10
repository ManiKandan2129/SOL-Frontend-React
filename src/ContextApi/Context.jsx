import React, { createContext, useState } from 'react';

const Context = createContext();

function ContextData({ children }) {

        const [isSidebarOpen, setSidebarOpen] = useState(false);
        const [navBarTop, setNavBarTop] = useState(28);
        const [isDrawerOpen, setDrawerOpen] = useState(false);

        const toggleSideMenu = () => {
            setSidebarOpen(!isSidebarOpen);
        };

        const toggleDrawer = (open) => {
            setDrawerOpen(open); 
        };

    return (
        <Context.Provider value={{ isSidebarOpen, setSidebarOpen, toggleSideMenu, navBarTop, setNavBarTop, isDrawerOpen, toggleDrawer }}>
            {children}
        </Context.Provider>
    );
}

export { Context, ContextData };
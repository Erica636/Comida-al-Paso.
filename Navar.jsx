import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);

    const toggleMenu = () => {
        setMenuAbierto(!menuAbierto);
    };

    const cerrarMenu = () => {
        setMenuAbierto(false);
    };

    return (
        <nav className="bg-orange-500 text-white shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <Link 
                        to="/" 
                        className="text-2xl font-bold hover:text-orange-200 transition-colors"
                        onClick={cerrarMenu}
                    >
                        🍽️ Comida al Paso
                    </Link>
                    
                    {/* Menu desktop */}
                    <div className="hidden md:flex space-x-6">
                        <Link to="/" className="hover:text-orange-200 transition-colors">
                            Inicio
                        </Link>
                        <Link to="/productos" className="hover:text-orange-200 transition-colors">
                            Productos
                        </Link>
                        <Link to="/about" className="hover:text-orange-200 transition-colors">
                            Acerca de
                        </Link>
                    </div>

                    {/* Botón hamburguesa */}
                    <button 
                        className="md:hidden text-2xl"
                        onClick={toggleMenu}
                    >
                        {menuAbierto ? '✕' : '☰'}
                    </button>
                </div>

                {/* Menu mobile */}
                {menuAbierto && (
                    <div className="md:hidden pb-4 space-y-2">
                        <Link 
                            to="/" 
                            className="block py-2 hover:text-orange-200 transition-colors"
                            onClick={cerrarMenu}
                        >
                            Inicio
                        </Link>
                        <Link 
                            to="/productos" 
                            className="block py-2 hover:text-orange-200 transition-colors"
                            onClick={cerrarMenu}
                        >
                            Productos
                        </Link>
                        <Link 
                            to="/about" 
                            className="block py-2 hover:text-orange-200 transition-colors"
                            onClick={cerrarMenu}
                        >
                            Acerca de
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
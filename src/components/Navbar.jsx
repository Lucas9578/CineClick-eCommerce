import './../App';
import CartWidget from "./CartWidget";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <h2 >CineClick</h2>
      </div>

			<ul className="navbar-categorias">
				<li><a href="#" className='navbar-enlaces'>Acción</a></li>
        <li><a href="#" className='navbar-enlaces'>Ciencia ficción</a></li>
        <li><a href="#" className='navbar-enlaces'>Drama</a></li>
        <li><a href="#" className='navbar-enlaces'>Animación</a></li>
			</ul>

			<CartWidget />
    </nav>
  );
}

export default Navbar;

import CartWidget from "./CartWidget";

function Navbar() {
  return (
    <nav>
      <div>
        <img src="" alt="" width={30} height={30} />
        <h2>CineClick</h2>
      </div>

			<ul>
				<li>Acción</li>
        <li>Ciencia ficción</li>
        <li>Drama</li>
        <li>Animación</li>
			</ul>

			<CartWidget />
    </nav>
  );
}

export default Navbar;

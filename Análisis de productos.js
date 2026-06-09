const productos = [
    { nombre: "Portátil", precio: 2500000, stock: 5 },
    { nombre: "Mouse Óptico", precio: 80000, stock: 0 }, // Sin stock
    { nombre: "Teclado Mecánico", precio: 150000, stock: 12 },
    { nombre: "Monitor 24'", precio: 850000, stock: 3 },
    { nombre: "Audífonos Gamer", precio: 120000, stock: 0 } // Sin stock
];

const conStock = productos.filter(p => p.stock > 0);
console.log("Productos con stock disponible:", conStock);

const nombresMayuscula = productos.map(p => p.nombre.toUpperCase());
console.log("Nombres de productos en mayúsculas:", nombresMayuscula);

const valorTotalInventario = productos.reduce((total, p) => total + (p.precio * p.stock), 0);
console.log(`Valor total del inventario: $${valorTotalInventario}`);
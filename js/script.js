// 1. Arreglo de productos
const productos = [
    {
        nombre: "Laptop",
        precio: 15000,
        categoria: "Tecnología"
    },
    {
        nombre: "Mouse",
        precio: 350,
        categoria: "Tecnología"
    },
    {
        nombre: "Cuaderno",
        precio: 80,
        categoria: "Papelería"
    },
    {
        nombre: "Audífonos",
        precio: 99,
        categoria: "Tecnología"
    },
    {
        nombre: "Pluma",
        precio: 25,
        categoria: "Papelería"
    },
    {
        nombre: "Mochila",
        precio: 90,
        categoria: "Accesorios"
    }
];

document.getElementById("mostrarBtn").addEventListener("click", () => {

    let salida = "";

    // Mostrar productos originales
    console.log("Productos originales:", productos);

    salida += "PRODUCTOS ORIGINALES:\n";
    salida += JSON.stringify(productos, null, 2);

    // 2. Filtrar productos menores a $100
    const productosBaratos = productos.filter(producto => producto.precio < 100);

    console.log("Productos menores a $100:", productosBaratos);

    salida += "\n\nPRODUCTOS MENORES A $100:\n";
    salida += JSON.stringify(productosBaratos, null, 2);

    // 3. Ordenar alfabéticamente
    const productosOrdenados = productosBaratos.sort((a, b) => 
        a.nombre.localeCompare(b.nombre)
    );

    console.log("Productos ordenados:", productosOrdenados);

    salida += "\n\nPRODUCTOS ORDENADOS ALFABÉTICAMENTE:\n";
    salida += JSON.stringify(productosOrdenados, null, 2);

    // 4. Obtener solo nombres
    const nombresProductos = productosOrdenados.map(producto => producto.nombre);

    console.log("Nombres de productos:", nombresProductos);

    salida += "\n\nNOMBRES DE PRODUCTOS:\n";
    salida += JSON.stringify(nombresProductos, null, 2);

    // 6. Método extra: reduce()
    const totalPrecios = productos.reduce((acumulador, producto) => {
        return acumulador + producto.precio;
    }, 0);

    console.log("Suma total de precios:", totalPrecios);

    salida += "\n\nSUMA TOTAL DE PRECIOS (reduce):\n";
    salida += totalPrecios;

    // Método extra: some()
    const hayProductosCaros = productos.some(producto => producto.precio > 10000);

    console.log("¿Hay productos mayores a $10,000?", hayProductosCaros);

    salida += "\n\n¿HAY PRODUCTOS MAYORES A $10,000? (some):\n";
    salida += hayProductosCaros;

    // Mostrar en pantalla
    document.getElementById("salida").textContent = salida;
});
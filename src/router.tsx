import { createBrowserRouter } from "react-router-dom";
import { Layouts } from "./layouts/Layouts";
import { loader as ProductsLoader, Products, action as updateAvailabilityActiion } from "./views/Products";
import { action as newProductAction, NewProduct } from "./views/NewProduct";
import { action as editProductAction, EditProduct, loader as editProductLoader } from "./views/EditProduct";
import { action as deleteProductAction } from "./components/ProductDetails";


export const router = createBrowserRouter([
    {
        // la pagina principal
        path: '/',
        element: <Layouts />,
        // los que esten adentro van hacer hijos del Layouts
        children: [
            {
                // para que se muestre cuando se visite la pagina principal
                index: true,
                element: <Products />,
                loader: ProductsLoader,
                action: updateAvailabilityActiion,
                // elimina el error de No `HydrateFallback` element provided to render during initial hydration
                // se le puede poner algo como cargando o icono o un componente en este caso le puse lo mismo para que no se vea diferente
                hydrateFallbackElement: <h2 className="text-2xl font-black text-slate-500">Productos</h2>,
            },
            {
                // esa seria la ruta agregada al patch inicial
                path: 'productos/nuevo',
                element: <NewProduct />,
                action: newProductAction,
            },
            // definimos una ruta para la edicion
            {
                // ROA Pattern - Reource-oriented sedign
                path: 'productos/:id/editar',
                element: <EditProduct />,
                loader: editProductLoader,
                action: editProductAction,
                hydrateFallbackElement: <h1>Cargando...</h1>
            },
            {
                path: 'productos/:id/eliminar',
                action: deleteProductAction

            }
        ]
    },
    //  si quiero crear otro grupo va aqui
])
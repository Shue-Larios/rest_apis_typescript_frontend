import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom"
import { getProduct, updateProductAvailability } from "../services/ProductService";
import { ProductDetails } from "../components/ProductDetails";
import type { Product } from "../types";


export async function loader() {
    // siempre tiene que retornar algo
    const products = await getProduct()
    return products
}

export async function action({ request }: ActionFunctionArgs) {
    // leyendo los datos que me mandaron por el action
    const data = Object.fromEntries(await request.formData())
    // me aseguro mandando el id como numero
    await updateProductAvailability(+data.id)

    return {}
}

export const Products = () => {

    // para utilizar los datos del API
    const products = useLoaderData() as Product[]


    return (
        <>
            <div className=" flex justify-between">
                <h2 className="text-2xl font-black text-slate-500">Productos</h2>
                <Link to={"productos/nuevo"}
                    className="rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
                >
                    Agregar Producto
                </Link>
            </div>

            <div className="p-2">
                <table className="w-full mt-5 table-auto">
                    <thead className="bg-slate-800 text-white">
                        <tr>
                            <th className="p-2">Producto</th>
                            <th className="p-2">Precio</th>
                            <th className="p-2">Disponibilidad</th>
                            <th className="p-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <ProductDetails
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </tbody>
                </table>
            </div>


        </>

    )
}


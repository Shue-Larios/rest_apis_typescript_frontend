import { Form, redirect, useFetcher, useNavigate, type ActionFunctionArgs } from "react-router-dom"
import { formatCurrency } from "../helpers"
import type { Product } from "../types"
import { deleteProduct } from "../services/ProductService"
import Swal from "sweetalert2"

type ProductDetailsProps = {
    product: Product
}

// definimos el action para eliminar
export async function action({ params }: ActionFunctionArgs) {


    const result = await Swal.fire({
        title: "Estas seguro?",
        text: "¡No podrás revertir esto!",
        icon: "warning",
        showCancelButton: true,
        cancelButtonText: "Cancelar",
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "¡Sí, bórralo!"
    });

    if (result.isConfirmed) {
        if (params.id !== undefined) {
            await deleteProduct(+params.id);  // Aquí tu await ahora funciona
        }

        await Swal.fire({
            title: "¡Eliminada!",
            text: "Su archivo ha sido eliminado.",
            icon: "success"
        });


    }


    return redirect("/");
}

export const ProductDetails = ({ product }: ProductDetailsProps) => {
    // fetcher es bastante util cuando quieres hacer interacciones y mantenerte en la misma pagina
    const fetcher = useFetcher()
    const navigate = useNavigate()

    const isAvailable = product.availability



    return (
        <tr className="border-b ">
            <td className="p-3 text-lg text-gray-800">
                {product.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(product.price)}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {/* como vamos a realizar algo ponemos form */}
                <fetcher.Form action="" method="POST">
                    <button
                        type="submit"
                        // en name y value mando el dato que voy a ocupar para leerlo en el action en este caso ocupo solo el id
                        name="id"
                        value={product.id}
                        className={`${isAvailable ? 'text-black' : 'text-red-600'} rounded-lg p-2 text-xs uppercase font-bold w-full border border-black-100 hover: cursor-pointer`}
                    >
                        {isAvailable ? 'Disponible' : "No Disponible"}
                        {/* sii ocupo mandar otros datos para leerlos en el action */}
                        {/* <input type="hidden" name="id" value={product.id} /> */}
                    </button>
                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-gray-800 ">
                <div className="flex gap-2 items-center">
                    {/* en este button utilizamos useNavigate x eso usamos el onclick */}
                    <button
                        className="bg-indigo-600 cursor-pointer  text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
                        onClick={() => navigate(`/productos/${product.id}/editar`)}
                    >
                        Editar
                    </button>
                    {/* form por que es de React Router Dom y aca le definimos la accion */}
                    <Form className="w-full"
                        method="POST"
                        action={`productos/${product.id}/eliminar`}
                    // este se ejecuta antes que el antion
                    // onSubmit={}
                    >
                        <input type="submit"
                            className="bg-red-600 cursor-pointer  text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
                            value="Eliminar"
                        />
                    </Form>
                </div>
            </td>
        </tr>
    )
}

// esta es la funcion que va unida en el action del Form de React Router y que tiene que ir en el router.tsx
// en estas funciones se recomiend action como nombre y se va a procesar todos los datos del formulario

import { Form, Link, redirect, useActionData, useLoaderData, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router-dom"
import { getProductById, updateProduct } from "../services/ProductService"
import { ErrorMessage } from "../components/ErrorMessage"
import type { Product } from "../types"
import { ProductForm } from "../components/ProductForm"

// params para extraer parametros de la url
// LoaderFunctionArgs es el tipo que trae ya react router de esta exiten dos si no se pasa ningun argumento se pasa la que no tiene Args
export async function loader({ params }: LoaderFunctionArgs) {

    // para evitar error de si el numero viene undefined
    if (params.id !== undefined) {
        // con el + me aseguro que no sea string
        const product = await getProductById(+params.id)
        // si se busca por un producto que no se encuentra poniendo el id de forma manual
        if (!product) {
            // lo mando a la pagina principal
            return redirect('/')
        }
        return product
    }
}



// request es lo que se esta mandando desde el formulario
// ActionFunctionArgs es el tipo que trae ya react router de esta exiten dos si no se pasa ningun argumento se pasa la que no tiene Args
export async function action({ request, params }: ActionFunctionArgs) {
    // creo una funcion obteniendo los datos del formulario que estan en formData
    const data = Object.fromEntries(await request.formData())
    //    validacion
    let error = ""
    if (Object.values(data).includes("")) {
        error = "Todos los campos son obligatorios"
    }
    if (error.length) {
        return error
    }
    if (params.id !== undefined) {
        await updateProduct(data, +params.id)
        // Siempre en este action tiene que tener un return
        return redirect('/')
    }
}

const availabilityOptions = [
    { name: 'Disponible', value: true },
    { name: 'No Disponible', value: false }
]


export const EditProduct = () => {
    // useActionData tenemos acceso a lo que retornamos en la funcion de action
    // utilizar este cuando queremos traer los datos de un formulario
    const error = useActionData() as string


    const product = useLoaderData() as Product

    return (
        <>
            <div className=" flex justify-between">
                <h2 className="text-2xl font-black text-slate-500">Editar Producto</h2>
                <Link to="/"
                    className="rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
                >
                    Volver a Productos
                </Link>
            </div>

            {error && <ErrorMessage>{error} </ErrorMessage>}

            {/* esta eqtiqueta de Form es de React Router Dom */}
            <Form
                className="mt-10"
                method="POST"
            >


                <ProductForm
                    product={product}
                />


                <div className="mb-4">
                    <label
                        className="text-gray-800"
                        htmlFor="availability"
                    >Disponibilidad:</label>
                    <select
                        id="availability"
                        className="mt-2 block w-full p-3 bg-gray-50"
                        name="availability"
                        defaultValue={product?.availability.toString()}
                    >
                        {availabilityOptions.map(option => (
                            <option key={option.name} value={option.value.toString()}>{option.name}</option>
                        ))}
                    </select>
                </div>


                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Guardar Cambios"
                />
            </Form>

        </>

    )
}


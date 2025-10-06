import { Link, Form, useActionData, type ActionFunctionArgs, redirect } from "react-router-dom"
import { ErrorMessage } from "../components/ErrorMessage"
import { addProduct } from "../services/ProductService"
import { ProductForm } from "../components/ProductForm"

// esta es la funcion que va unida en el action del Form de React Router y que tiene que ir en el router.tsx
// en estas funciones se recomiend action como nombre y se va a procesar todos los datos del formulario
// request es lo que se esta mandando desde el formulario
export async function action({ request }: ActionFunctionArgs) {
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
    await addProduct(data)
    // Siempre en este action tiene que tener un return
    return redirect('/')

}

export const NewProduct = () => {
    // useActionData tenemos acceso a lo que retornamos en la funcion de action
    // utilizar este cuando queremos traer los datos de un formulario
    const error = useActionData() as string

    return (
        <>
            <div className=" flex justify-between">
                <h2 className="text-2xl font-black text-slate-500">Registrar Producto</h2>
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

                <ProductForm />

                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Registrar Producto"
                />
            </Form>

        </>

    )
}

import type { Product } from "../types"

type ProductFormProps = {
    // ? Le digo que puede haber un producto o no para reutilizar el componente en crear y en actualizar los datos
    product?: Product
}



export const ProductForm = ({ product }: ProductFormProps) => {

    return (
        <>
            <div className="mb-4">
                <label
                    className="text-gray-800"
                    htmlFor="name"
                >Nombre Producto:</label>
                <input
                    id="name"
                    type="text"
                    className="mt-2 block w-full p-3 bg-gray-50"
                    placeholder="Nombre del Producto"
                    name="name"
                    // con el ? le digo que ese valor es opcional ya que en crear producto no viene solo en editar 
                    defaultValue={product?.name}
                />
            </div>
            <div className="mb-4">
                <label
                    className="text-gray-800"
                    htmlFor="price"
                >Precio:</label>
                <input
                    id="price"
                    type="number"
                    className="mt-2 block w-full p-3 bg-gray-50"
                    placeholder="Precio Producto. ej. 200, 300"
                    name="price"
                    defaultValue={product?.price}
                />
            </div>

        </>
    )
}

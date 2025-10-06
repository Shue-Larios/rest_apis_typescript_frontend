import { array, boolean, number, object, string, type InferOutput  } from "valibot";

// esto es cuando no tiene ID ni la disponibilidad
export const DraftProductSchema = object({
    name: string(),
    price: number()
})

export const ProductSchema = object({
    id: number(),
    name: string(),
    price: number(),
    availability: boolean()
})
// aca se puede hacer esto separado el array o lo uno con el Schema normal
export const  ProductsSchema = array(ProductSchema)
export type Product = InferOutput<typeof ProductSchema>
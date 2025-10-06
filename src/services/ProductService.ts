// esto es lo que interactua con nuestra API

import { number, safeParse, parse, pipe, string, transform } from "valibot";
import { DraftProductSchema, ProductSchema, ProductsSchema, type Product } from "../types";
import axios from "axios";
import { toBoolean } from "../helpers";

type ProductData = {
    [k: string]: FormDataEntryValue;
}

// funcion para agregar un producto 
export async function addProduct(data: ProductData) {
    try {
        // le estamos pasando un objeto ya modificado xk recibe el precio como string
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            // convierto el numero de string a number
            price: +data.price
        })
        if (result.success) {
            // en el caso que todo este bien
            const url = `${import.meta.env.VITE_API_URL}/api/products`
            await axios.post(url, {
                // output son los datos de salida ya verificados del valibot
                name: result.output.name,
                price: result.output.price
            })
        } else {
            throw new Error('Datos no validos')
        }
    } catch (error) {
        console.log(error);
    }
}

// funcion para obtener los productos
export async function getProduct() {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`
        const { data } = await axios(url)
        const result = safeParse(ProductsSchema, data.data)
        if (result.success) {
            // retornamos lo que valibot manda ya limpio
            return result.output
        } else {
            throw new Error('Hubo un error...')
        }
    } catch (error) {
        console.log(error);
    }
}


// funcion para obtener los productos
export async function getProductById(id: Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        const { data } = await axios(url)
        const result = safeParse(ProductSchema, data.data)
        if (result.success) {
            // retornamos lo que valibot manda ya limpio
            return result.output
        } else {
            throw new Error('Hubo un error...')
        }
    } catch (error) {
        console.log(error);
    }
}

// funcion para actualizar los registros
export async function updateProduct(data: ProductData, id: Product['id']) {
    const NumberSchema = pipe(string(), transform(Number), number());
    try {
        const result = safeParse(ProductSchema, {
            id,
            name: data.name,
            price: parse(NumberSchema, data.price),
            // le coloco toString para que conveirta el valor en string xk la funcion eso recibe
            availability: toBoolean(data.availability.toString())
        })
        // si todo esta bien
        if (result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
            // en el output ya salen limpios los datos que fueron comparados en valibot
            await axios.put(url, result.output)
        }

    } catch (error) {
        console.log(error)

    }
}

// funcion para eliminar registros
export async function deleteProduct(id: Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.delete(url)
    } catch (error) {

    }

}


// para actualizar la disponibilidad de los productos
export async function updateProductAvailability(id: Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.patch(url)
    } catch (error) {
        console.log(error);

    }
}
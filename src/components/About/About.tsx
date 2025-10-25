import Image from "next/image";
import { Transition } from "../Transition";

export function About() {
    return (
        <Transition className="grid gap-4 px-4 py-8 md:py-44 md:px-36 md:grid-cols-2">
            <div className="flex flex-col items-center justify-center max-w-xl mb-7" id="absolute">
                <h4 className="text-secondary">Sobre nosotros </h4>
                <h2 className="my-4 text-3xl font-semibold">Mas de 1000 vivienda para comprar en RD</h2>
                <p className="mb-10 mt-7">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et nobis odit molestiae quo doloribus quod. Deleniti molestiae aut aperiam quasi odio nulla natus illo, blanditiis beatae officia, sit culpa aspernatur!</p>
                <button className="px-4 py-3 text-white transition-all duration-200 rounded-lg bg-secondary hover:bg-black">Cargar mas</button>
            </div>
            <div className="flex items-center justify-center">
                <Image src='/assets/house.jpeg' alt="about" width={350} height={450} className="w-auto h-auto" priority />
            </div>
        </Transition>
    )
}

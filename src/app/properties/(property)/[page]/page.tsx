'use client'

import { Error404 } from "@/components/Error404";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { dataProperties } from "@/components/Properties/Properties.data";
import { Property } from "@/components/Property";
import { Transition } from "@/components/Transition";
import { TransitionPage } from "@/components/TransitionPage";
import { useParams } from "next/navigation"

export default function Page() {

    const router = useParams()
    const propertyId = router.page;
    const filterPage = dataProperties.find(property => property.id === Number(propertyId))
    console.log(filterPage);
    

    return (
        <>
            <TransitionPage />
            <Header />
            {filterPage ? (
                <Property house={filterPage} />
            ): (
                <Error404 />
            )}
            <Footer />
        </>
    )
}

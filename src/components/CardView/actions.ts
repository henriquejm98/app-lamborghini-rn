import { fetchGetCarData } from "../../api/getCars"
import { CarModel } from "./props"

export const loadCarData = async (id: number, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    try {
        const carData = await fetchGetCarData(id)

        if (carData != null) {
            setCarData(carData)
        }
    } catch(e) {
        console.log("Erro: ", e)
        setCarData(null)
    }
}

export const handlePreviousItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    try {
        let response;
        if (carData && carData?.id > 1) {
            response = await fetchGetCarData(carData.id - 1)
        }     

        if (response) {
            setCarData(response)
        }
    } catch(e) {
        console.log("Erro: ", e)
        setCarData(null)
    }
}

export const handleNextItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    try {
        let response;
        if (carData && carData?.id < 10) {
            response = await fetchGetCarData(carData.id + 1)
        }     

        if (response) {
            setCarData(response)
        }
    } catch(e) {
        console.log("Erro: ", e)
        setCarData(null)
    }
}


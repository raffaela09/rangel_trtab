import { View } from "react-native"
import { Image, ImageProps } from "expo-image"

interface TesteProp{
    title: string,
    description: string,
    price: number,
    image: ImageProps
}

//cria novo componente e a interface do component
//no caso oq vai chegar doq esta sendo consumido
export default function Teste(){
    return(
        <View>
            
        </View>
    )
}
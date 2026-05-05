import { Text, View, FlatList } from "react-native";
import { useEffect, useState } from "react";
import Teste from "./teste";
export default function Index() {
  //useState para chamar os dados.
  //vai ser acionado a partir da mudanca de estado, assim que mudar, o useEffect é acionado, ou caso n passar nada, ao qualquer mudanca na pagina, o useEffect é chamado.
  //metodo que espera que carrega onload -> tipo feach, joga sempre dentro do useEffect as functions etx
  //.json tira as aspas da chave
  //crio um component a parte na pasta
  //crio uma pasta de interface e importo e uso como modelo (a pasta chama models, com os props doq ta sendo chamado ) -> produtosModel.tsx, e ai traz la do component a interface
  //crio ele e exporta 
  // e entao importa no componente 
  //o img é um vetor entao precisa colocar a lista [] na frente do imgProps, ja que é uma lista de imgs
  //ap chamar, no flatlist e o componente, vc é obrigado a colocar a posicao
  //se colocar ?: nao torna a prop obrigatoria
  //lembrar de fechar o flatlist
  //passar pro componente os dados -> <Text>{title}</Text> etc
  //pra passar aimg -> precis
        const [dados, setDados] = useState([])
        useEffect(()=>{
          receberDados()
      }, [dados])
                function receberDados(){
                  fetch(`https://dummyjson.com/products?select=id,title,description,price,images`).then((response)=> response.json()).then((data) => setDados(data.products))
                }
  return (
    <View


      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FlatList
      data={dados}
      keyExtractor={}
      renderItem={({item})=>(<Teste description={item.description}/>)}
      />
      <Text>{dados}</Text>
    </View>
  );
}

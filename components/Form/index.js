import React, { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import ResultImc from '../Result/index';

export default function Form(){
    const [height, setHeight] = useState(null);
    const [weight, setWeight] = useState(null);
    const [messageImc, setMessageImc] = useState("Preencha os dados");
    const [imc, setImc] = useState(null);
    const [textButton, setTextButton] = useState("Calcular");

    function imcCalculator(){
        return setImc((weight/(height*height)).toFixed(2))
    }

    function validationImc(){
        if(weight != null && height != null){
            imcCalculator()
            setMessageImc("Seu IMC eh igual: ")
            setTextButton("Calcular Novamente")
            return
        }
        setImc(null)
        setTextButton("Calcular")
        setMessageImc("preencha os dados")
    }
    return(

        <View>
            <View>
                <Text>Altura</Text>
                <TextInput onChangeText={setHeight} value={height} placeholder="Ex. 1.70" keyboardType='numeric'></TextInput>
                <Text>Peso</Text>
                <TextInput onChangeText={setWeight} value={weight} placeholder="Ex. 78.0" keyboardType='numeric'></TextInput>
                <Button onPress={()=> validationImc()} title="Calcular IMC"></Button>
                <ResultImc messageResultImc = {messageImc} resultImc={imc}> </ResultImc>
            </View>
        </View>
    );
}
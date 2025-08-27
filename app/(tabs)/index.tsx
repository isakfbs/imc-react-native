import { StyleSheet, View } from 'react-native';
import Main from '../../components/Main';
import Title from '../../components/Title';

export default function HomeScreen() {
  return (
    <View
      style = {styles.container}>
        <Title/>
        <Main/>
      </View>
    
      
  );
}

const styles = StyleSheet.create({
  container:{
      flex:1,
      justifyContent: 'center',
      alignItems:'center',
      backgroundColor: 'white'
   }
});

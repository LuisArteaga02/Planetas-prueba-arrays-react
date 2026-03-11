import { StyleSheet, Text, View,Image, ScrollView , Modal, Button,TouchableHighlight, ImageBackground} from 'react-native';
import react,{useState} from 'react';

export default function App() {
  const [modalplaneta, setmodalplaneta] = useState(false);
  const [planetaseleccionado,setplanetaseleccionado] = useState(false);
  const backgroundImage = require('./assets/93c5807120ad42b4c3fbd1c67a35bf9e 1.jpg');
  const planetas = [
      "Mercurio es el planeta del sistema solar más cercano al Sol y el más pequeño. Recibió su nombre del dios romano Mercurio",
      "Venus es el segundo planeta del sistema solar en orden de proximidad al Sol y el tercero más pequeño después de Mercurio y Marte. Al igual que     Mercurio, carece de satélites naturales.",
      "La Tierra (del latín terra)[18]​ es el planeta del sistema solar donde vive la humanidad y que orbita alrededor de su estrella —el Sol— en la tercera órbita más interna.",
      "Marte es el cuarto planeta en orden de distancia al Sol y el segundo más pequeño del sistema solar, después de Mercurio.",
      "Júpiter es el planeta más grande del sistema solar y el quinto en orden de lejanía al Sol.[3]​ Es un gigante gaseoso que forma parte de los denominados planetas exteriores.",
      "Saturno es el sexto planeta del sistema solar contando desde el Sol, el segundo en tamaño y masa después de Júpiter y el único con un sistema de anillos visible desde la Tierra.",
      "Urano es el séptimo planeta del sistema solar, el tercero de mayor tamaño, y el cuarto más masivo. ",
      "Neptuno es el octavo planeta en distancia respecto al Sol y el más lejano del sistema solar. Forma parte de los denominados planetas exteriores, y dentro de estos, es uno de los gigantes helados y es el primero que fue descubierto gracias a predicciones matemáticas."
  ];
  
  const nombres = [
    "Mercurio",
    "Venus",
    "Tierra",
    "Marte",
    "Jupiter",
    "Saturno",
    "Urano",
    "Neptuno"
  ];

  const imagenes = [
  require('./src/img/mercurio.jpeg'),
  require('./src/img/venus.jpg'), // Asegúrate de tener Venus aquí
  require('./src/img/tierra.jpg'),
  require('./src/img/marte.jpg'),
  require('./src/img/jupiter.jpg'),
  require('./src/img/saturno.jpg'),
  require('./src/img/urano.jpg'),
  require('./src/img/neptuno.jpg')
];
  return (
    <>
    <ScrollView>
    <Modal transparent={true} animationType='slide' visible={modalplaneta} onRequestClose={()=>{
      alert('Modal fue cerrado')
    }}>
    
    <View style={styles.vistaModal}>
    <View style={styles.Modal}>
    <Text style={styles.subtitulo}>{planetaseleccionado?.nombres}</Text>
    <Text style={styles.descripcion}>{planetaseleccionado.planetas}</Text>
    <Button title="Cerrar" onPress={()=>{setmodalplaneta(!modalplaneta)}}></Button>
    </View>
    </View>
    </Modal>

    <View style={styles.nav}>
     <Text style={styles.titulo}>Planetas del sistema solar</Text>
    </View>
    <View style={{flexDirection:'row'}}>
      <Image 
      style={styles.banner}
      source={require('./src/img/a1a880d6077706cd010d354599fbc8b2.jpg')}/>
    </View>
    <ImageBackground source={backgroundImage} >
     <Text style={styles.titulo}>Planetas</Text>
     <View style={styles.listado}>
    {nombres.map((nombre,index)=> (
   <View key={index} style={styles.listaItem}>
     <Text style={styles.titulo}>{nombre}</Text>

     <View style={styles.listaItem}>
     <Text style={styles.titulo}></Text>
     <TouchableHighlight onPress={()=> {setplanetaseleccionado({nombres:nombres[index],planetas: planetas[index]});setmodalplaneta(!modalplaneta);   }}>
    <Image style={styles.planetas} source={imagenes[index]}/>
    </TouchableHighlight>
  
     </View>
     </View>
))}   
     </View>
    </ImageBackground>
    </ScrollView>
    
    </>
    
  );
}

const styles = StyleSheet.create({
  nav:{
    marginTop: 30,
    padding: 5,
    backgroundColor: '#1d131e',
    
  },
 banner:{
   height:250,
   flex:1
 },
 titulo:{
   fontWeight:'bold',
   fontSize:20,
   marginVertical:10,
   color: '#c52502',
   textAlign: 'center',
 },
planetas:{
  width:'100%',
  height:200,
  marginVertical:5,
  borderRadius:40,
},
listaItem:{
  flexBasis:'49%'
},
listado:{
  flexDirection:'row',
  flexWrap:'wrap',
  justifyContent:'space-between'
},
vistaModal:{
  backgroundColor: '#000000aaa',
  flex:1,
},
Modal:{
  backgroundColor:'#1d131e',
  margin:50,
  padding: 40,
  borderRadius: 10,
  flex: 1,
  
},
subtitulo:{
  fontWeight: 'bold',
  fontSize: 14,
  justifyContent: 'center',
   color: '#c52502',
},
descripcion:{
   color: '#c52502',
}
});

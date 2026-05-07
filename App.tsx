import {View, Text, StyleSheet, Button , TouchableOpacity} from 'react-native';
import {useState , useEffect} from 'react';

export default function App() {

  const [agua, setAgua] = useState<number>(0);
  const [meta, setMeta] = useState<number>(2000);

  const[darkMode, setDarkMode] = useState<boolean>(false);
  const[aquaMode, setAquaMode] = useState<boolean>(false);

  function beberAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  useEffect(() => {
      if (agua >= meta) {
        setAquaMode(true);
      } else {
        setAquaMode(false);
      }
    }, [agua, meta]);

  return (

    <View style={[styles.container , 
    darkMode ? styles.darkContainer : styles.lightContainer ,
    aquaMode ? styles.aquaContainer : null]}>

      <Text style={[styles.titulo ,
        darkMode ? styles.darkText : styles.lightText ,
        aquaMode ? styles.aquaText : null]}>
          Controle de Água
      </Text>

      <Text style={[styles.valor ,
        darkMode ? styles.darkText : styles.lightText ,
        aquaMode ? styles.aquaText : null]}>
        {agua}ml
      </Text>

      <TouchableOpacity style={[styles.button,
        darkMode ? styles.darkBtt : styles.lightBtt
      ]} onPress={beberAgua}>
        <Text style={[styles.valor ,
        darkMode ? styles.darkText : styles.lightText]}>
          Beber Água
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button,
        darkMode ? styles.darkBtt : styles.lightBtt
      ]} onPress={removerAgua}>
        <Text style={[styles.valor ,
        darkMode ? styles.darkText : styles.lightText]}>
          Remover Água
        </Text>
      </TouchableOpacity>

      {/* <View style={styles.button}>
        <Button 
        title="Remover Água"
        onPress={removerAgua}
        color={darkMode ? '#7ed7ab' : '#714b94'}
        />
      </View> */}

      <TouchableOpacity style={[styles.button,
        darkMode ? styles.darkBtt : styles.lightBtt
      ]} onPress={() => setAgua(0)}>
        <Text style={[styles.valor ,
        darkMode ? styles.darkText : styles.lightText]}>
          Novo Dia
        </Text>
      </TouchableOpacity>
      
        <TouchableOpacity style={[styles.button,
        darkMode ? styles.darkBtt : styles.lightBtt
      ]}  onPress={() => setDarkMode(!darkMode)}>
        <Text style={[styles.valor ,
        darkMode ? styles.darkText : styles.lightText]}>
            Trocar Tema
        </Text>
      </TouchableOpacity>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  valor: {
    fontSize: 25,
  },
  button: {
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
    width: 150,
    padding: 10,
    alignItems: 'center',
  },

  darkBtt: {
    backgroundColor: '#714b94',
  },
  lightBtt: {
    backgroundColor: '#7ed7ab',
  },

  darkContainer: {
    backgroundColor: '#121212',
  },
  lightContainer: {
    backgroundColor: '#c39bff',
  },

  darkText: {
    color: '#c39bff',
  },
  lightText: {
    color: '#000000',
  },

  aquaContainer: {
    backgroundColor: '#9ac5f9',
  },
  aquaText: {
    color: '#011592',
  },

});
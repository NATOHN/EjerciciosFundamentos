import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

// Función que retorna un saludo personalizado (uno solo, fijo)
function saludar(nombre: string) {
  return `Bienvenido ${nombre} tu setup te espera`;
}

export default function App() {
  const nombreUsuario = "Leonardo";
  const edad = 20;

  const productos = [
    { id: 1, nombre: "Teclado mecánico Ryzen P", icono: "keyboard" },
    { id: 2, nombre: "Procesador Ryzen9 5900X", icono: "chip" },
    { id: 3, nombre: "Mouse gamer inalámbrico", icono: "mouse" },
    { id: 4, nombre: "Microfono Maono DM40 P", icono: "microphone" },
  ];

  // Función que retorna el ícono correcto según el producto
  function obtenerIcono(tipo: string) {
    switch (tipo) {
      case "keyboard":
        return <Entypo name="keyboard" size={20} color="#374151" />;
      case "mouse":
        return <Entypo name="mouse" size={20} color="#374151" />;
      case "chip":
        return <FontAwesome6 name="microchip" size={18} color="#374151" />;
      case "microphone":
        return <FontAwesome6 name="microphone" size={18} color="#374151" />;
      default:
        return null;
    }
  }

  return (
    <View style={styles.container}>
      {/* Saludo personalizado */}
      <Text style={styles.saludo}>
  Bienvenido <Text style={styles.nombreDestacado}>{nombreUsuario}</Text> tu setup te espera
</Text>

      {/* Tarjeta de estado según edad */}
      <View style={styles.cardEstado}>
        <AntDesign name="idcard" size={18} color="#C2410C" style={styles.iconoEstado} />
        <Text style={styles.textoEstado}>
          {edad >= 18 ? "Mayor de edad" : "Menor de edad"}
        </Text>
      </View>

      {/* Título de la lista */}
      <View style={styles.encabezadoLista}>
        <AntDesign name="product" size={20} color="#1F2937" style={styles.iconoLista} />
        <Text style={styles.tituloLista}>Productos Gamer</Text>
      </View>

      {/* Lista de productos en tarjetas centradas */}
      <View style={styles.lista}>
        {productos.map((producto, index) => (
          <View key={producto.id} style={styles.itemCard}>
            <View style={styles.numeroCirculo}>
              <Text style={styles.numeroTexto}>{index + 1}</Text>
            </View>
            {obtenerIcono(producto.icono)}
            <Text style={styles.itemTexto}>{producto.nombre}</Text>
            <View style={styles.espaciador} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAF7",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  saludo: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: 24,
  },
  nombreDestacado: {
    color: "#df0202",
    fontWeight: "900",
  },
  cardEstado: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF0E6",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 32,
    alignSelf: "center",
  },
  iconoEstado: {
    marginRight: 10,
  },
  textoEstado: {
    fontSize: 15,
    fontWeight: "600",
    color: "#C2410C",
  },
  encabezadoLista: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  iconoLista: {
    marginRight: 8,
  },
  tituloLista: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
  },
  lista: {
    alignItems: "center",
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    width: 320,
  },
  numeroCirculo: {
    backgroundColor: "#d87878",
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  numeroTexto: {
    color: "#000000",
    fontWeight: "700",
    fontSize: 14,
  },
  itemTexto: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
    marginLeft: 10,
  },
  espaciador: {
    flex: 1,
  },
});
onClick -> clic del usuario
onChange -> cuando escribe en un input
onSubmit -> cuando envia un formulario
onKeyDown -> pulsa una tecla
onMouseEnter -> pasa el mouse


<button onclick="hacerAlgo()"></button>
<button onClick={hacerAlgo}></button>

useState -> hook
Crear una variable de estado
Crea una función para actualizar algo
le dice a React: "ciando cambiar

const [valor, setValor] = useState(valorInicial);
const [contador, setContador] = useState(0);
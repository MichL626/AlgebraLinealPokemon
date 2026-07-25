const conceptos = [
    {
      id: 1,
  
      nombre: "Espacio Vectorial",
  
      categoria: "Espacios vectoriales",
  
      imagen: "assets/espacio-vectorial.webp",
  
      definicion:
        "Un espacio vectorial es un conjunto de vectores en el que se pueden realizar dos operaciones principales: sumar vectores y multiplicarlos por números llamados escalares. Al realizar estas operaciones, el resultado debe continuar perteneciendo al mismo conjunto.",
  
      analogia:
        "El mundo Pokémon puede representar un espacio vectorial. Todas sus regiones, entrenadores y Pokémon forman parte de un mismo universo y funcionan bajo unas reglas comunes. De manera similar, los vectores pertenecen a un espacio y deben respetar sus propiedades matemáticas.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué tiene que cumplir un conjunto para ser un espacio vectorial?",
  
          respuesta:
            "Debe estar cerrado bajo la suma de vectores y la multiplicación por escalares, contener un vector cero y cumplir propiedades como la asociatividad, la conmutatividad y la distributividad."
        },
        {
          pregunta:
            "¿Por qué ℝ² lo es y un conjunto cualquiera de puntos no necesariamente?",
  
          respuesta:
            "ℝ² contiene todos los pares ordenados de números reales y conserva sus elementos al sumar vectores o multiplicarlos por escalares. Un conjunto cualquiera podría perder elementos al aplicar esas operaciones y, por eso, no necesariamente sería un espacio vectorial."
        }
      ]
    },
  
    {
      id: 2,
  
      nombre: "Subespacio Vectorial",
  
      categoria: "Espacios vectoriales",
  
      imagen: "assets/subespacio-vectorial.webp",
  
      definicion:
        "Un subespacio vectorial es una parte de un espacio vectorial que también cumple por sí misma todas las condiciones necesarias para ser un espacio vectorial. Debe contener el vector cero y mantenerse cerrado bajo la suma y la multiplicación por escalares.",
  
      analogia:
        "La región de Kanto puede compararse con un subespacio. Kanto forma parte del mundo Pokémon completo, pero dentro de ella continúan existiendo Pokémon, entrenadores, rutas y las mismas reglas generales. Es un mundo más pequeño contenido dentro de otro más grande.",
  
      preguntas: [
        {
          pregunta:
            "¿En qué se diferencia de un espacio vectorial completo?",
  
          respuesta:
            "Un subespacio está contenido dentro de otro espacio vectorial. Puede ser más pequeño, pero debe seguir cumpliendo las mismas propiedades matemáticas."
        },
        {
          pregunta:
            "¿Puede ser tan grande como el espacio original?",
  
          respuesta:
            "Sí. Todo espacio vectorial es también un subespacio de sí mismo. Además, el conjunto que contiene únicamente al vector cero es el subespacio más pequeño posible."
        }
      ]
    },
  
    {
      id: 3,
  
      nombre: "Independencia Lineal",
  
      categoria: "Espacios vectoriales",
  
      imagen: "assets/independencia-lineal.webp",
  
      definicion:
        "Un conjunto de vectores es linealmente independiente cuando ninguno de sus vectores puede obtenerse mediante una combinación de los demás. Esto significa que cada vector aporta una dirección o información que no estaba presente anteriormente.",
  
      analogia:
        "Un equipo Pokémon balanceado representa la independencia lineal. Cada integrante aporta una capacidad distinta, como velocidad, defensa, ataque o cobertura de tipos. Si todos los Pokémon cumplieran exactamente la misma función, algunos serían redundantes y el equipo sería semejante a un conjunto linealmente dependiente.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué significa que un vector dependa de los demás?",
  
          respuesta:
            "Significa que puede escribirse como una combinación lineal de los otros vectores. En ese caso, no aporta una dirección ni información nueva."
        },
        {
          pregunta:
            "¿Cómo se nota?",
  
          respuesta:
            "Se puede comprobar buscando escalares, no todos iguales a cero, que permitan combinar los vectores y obtener el vector cero. También puede notarse cuando un vector es múltiplo o combinación de los demás."
        }
      ]
    },
  
    {
      id: 4,
  
      nombre: "Base",
  
      categoria: "Base y dimensión",
  
      imagen: "assets/base-dimension.webp",
  
      definicion:
        "Una base es un conjunto de vectores linealmente independientes que permite generar todos los vectores de un espacio vectorial. Es un conjunto suficiente para construir todo el espacio y, al mismo tiempo, no contiene elementos redundantes.",
  
      analogia:
        "Un equipo Pokémon balanceado puede representar una base. Cada Pokémon cumple una función diferente y, en conjunto, permiten responder a muchas situaciones de combate. Si se elimina un integrante esencial, quedan posibilidades sin cubrir; si se agregan varios con la misma función, algunos resultan redundantes.",
  
      preguntas: [
        {
          pregunta:
            "¿Por qué una base no puede tener vectores de más?",
  
          respuesta:
            "Porque, si uno de ellos pudiera obtenerse utilizando los demás, el conjunto dejaría de ser linealmente independiente y ese vector sería redundante."
        },
        {
          pregunta:
            "¿Por qué no puede tener vectores de menos?",
  
          respuesta:
            "Porque ya no sería posible generar todos los vectores del espacio. Una base debe ser suficiente para cubrir todo el espacio vectorial."
        }
      ]
    },
  
    {
      id: 5,
  
      nombre: "Dimensión",
  
      categoria: "Base y dimensión",
  
      imagen: "assets/base-dimension.webp",
  
      definicion:
        "La dimensión de un espacio vectorial es la cantidad de vectores que contiene cualquiera de sus bases. Todas las bases de un mismo espacio tienen exactamente el mismo número de vectores.",
  
      analogia:
        "Si el equipo Pokémon que usamos como base está formado por seis integrantes esenciales, la dimensión sería seis. La dimensión no indica qué Pokémon forman el equipo, sino cuántos elementos independientes son necesarios para constituir esa base.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué nos dice la dimensión de un espacio?",
  
          respuesta:
            "Indica cuántas direcciones independientes se necesitan para describir o generar todos los elementos del espacio vectorial."
        },
        {
          pregunta:
            "¿Puede una base del mismo espacio tener una cantidad diferente?",
  
          respuesta:
            "No. Aunque un espacio puede tener muchas bases diferentes, todas deben tener la misma cantidad de vectores. Esa cantidad es precisamente su dimensión."
        }
      ]
    },
  
    {
      id: 6,
  
      nombre: "Rango de una Matriz",
  
      categoria: "Matrices",
  
      imagen: "assets/rango.webp",
  
      definicion:
        "El rango de una matriz es la cantidad máxima de filas o columnas linealmente independientes que posee. Indica cuánta información realmente diferente contiene la matriz y cuántas direcciones pueden generarse a partir de ella.",
  
      analogia:
        "La Pokédex puede representar el rango. Una Pokédex con registros de especies diferentes contiene mucha información independiente. Si varias entradas fueran copias de la misma especie, ocuparían espacio, pero no aportarían información nueva. Por eso su rango efectivo sería menor.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué indica el rango sobre la información de una matriz?",
  
          respuesta:
            "Indica cuántas filas o columnas aportan información independiente y cuántas direcciones distintas puede producir la matriz."
        },
        {
          pregunta:
            "¿Qué ocurre cuando el rango es bajo?",
  
          respuesta:
            "Significa que existe información repetida o dependiente. Algunas filas o columnas pueden obtenerse combinando otras y, por lo tanto, no aportan información nueva."
        }
      ]
    },
  
    {
      id: 7,
  
      nombre: "Transformación Lineal",
  
      categoria: "Transformaciones lineales",
  
      imagen: "assets/transformacion-lineal.webp",
  
      definicion:
        "Una transformación lineal es una función que convierte vectores de un espacio en vectores de otro espacio, conservando la suma de vectores y la multiplicación por escalares.",
  
      analogia:
        "La evolución de Treecko a Grovyle y luego a Sceptile sirve como representación visual de una transformación. El Pokémon cambia sus características y su forma, pero el cambio sigue unas reglas definidas. En matemática, una transformación lineal también modifica elementos respetando reglas específicas.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué dos propiedades debe cumplir para ser lineal?",
  
          respuesta:
            "Debe conservar la suma, de modo que T(u + v) = T(u) + T(v), y conservar la multiplicación por escalares, de modo que T(cu) = cT(u)."
        },
        {
          pregunta:
            "¿Por qué no cualquier cambio es una transformación lineal?",
  
          respuesta:
            "Porque algunos cambios alteran la suma o la multiplicación por escalares. Una transformación lineal no puede modificar arbitrariamente la estructura del espacio."
        }
      ]
    },
  
    {
      id: 8,
  
      nombre: "Matriz de una Transformación",
  
      categoria: "Transformaciones lineales",
  
      imagen: "assets/matriz-transformacion.webp",
  
      definicion:
        "Una transformación lineal puede representarse mediante una matriz. Al multiplicar esa matriz por un vector, se obtiene el vector transformado. Esto permite describir y calcular transformaciones de una forma organizada.",
  
      analogia:
        "La matriz puede compararse con las reglas internas del juego que controlan una evolución Pokémon. El jugador observa el resultado de la evolución, mientras que el programa utiliza instrucciones y cálculos para producir ese cambio. La matriz funciona como esas instrucciones matemáticas.",
  
      preguntas: [
        {
          pregunta:
            "¿Para qué sirve escribir una transformación como matriz?",
  
          respuesta:
            "Permite calcular fácilmente la imagen de cualquier vector mediante una multiplicación matricial y facilita el análisis de propiedades de la transformación."
        },
        {
          pregunta:
            "¿Qué ganamos con eso?",
  
          respuesta:
            "Podemos almacenar, aplicar, combinar y estudiar transformaciones utilizando operaciones conocidas entre matrices."
        }
      ]
    },
  
    {
      id: 9,
  
      nombre: "Núcleo o Kernel",
  
      categoria: "Transformaciones lineales",
  
      imagen: "assets/kernel.webp",
  
      definicion:
        "El núcleo de una transformación lineal es el conjunto de todos los vectores que, después de aplicar la transformación, se convierten en el vector cero.",
  
      analogia:
        "Cuando un ataque eléctrico se utiliza contra un Pokémon de tipo Tierra, el ataque no produce daño por la inmunidad del tipo. El resultado es cero. De manera parecida, los vectores que pertenecen al kernel pierden todo su efecto y terminan transformados en el vector cero.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué vectores caen en el núcleo?",
  
          respuesta:
            "Todos los vectores x que cumplen T(x) = 0, donde 0 representa el vector cero del espacio de llegada."
        },
        {
          pregunta:
            "¿Qué nos dice eso sobre la transformación?",
  
          respuesta:
            "Nos indica qué información o direcciones se pierden durante la transformación. Si el núcleo contiene vectores distintos de cero, varias entradas pueden volverse indistinguibles."
        }
      ]
    },
  
    {
      id: 10,
  
      nombre: "Transformación Inyectiva",
  
      categoria: "Transformaciones lineales",
  
      imagen: "assets/inyectiva.webp",
  
      definicion:
        "Una transformación es inyectiva cuando entradas diferentes siempre producen salidas diferentes. Esto significa que la transformación no mezcla dos vectores distintos en un mismo resultado.",
  
      analogia:
        "Podemos imaginar diferentes líneas de evolución normales: Bulbasaur evoluciona a Ivysaur, Charmander a Charmeleon y Squirtle a Wartortle. Cada Pokémon inicial llega a una evolución distinta, por lo que ninguna pareja de entradas diferentes termina en la misma salida.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué significa que dos vectores distintos no lleguen al mismo destino?",
  
          respuesta:
            "Significa que la transformación conserva la diferencia entre sus entradas y que cada salida permite identificar de cuál entrada provino."
        },
        {
          pregunta:
            "¿Tiene relación con el núcleo?",
  
          respuesta:
            "Sí. Una transformación lineal es inyectiva exactamente cuando su núcleo contiene únicamente al vector cero."
        }
      ]
    },
  
    {
      id: 11,
  
      nombre: "Transformación Sobreyectiva",
  
      categoria: "Transformaciones lineales",
  
      imagen: "assets/sobreyectiva.webp",
  
      definicion:
        "Una transformación es sobreyectiva cuando todos los elementos del espacio de llegada pueden obtenerse a partir de alguna entrada. Ninguna salida posible queda sin alcanzar.",
  
      analogia:
        "Las evoluciones de Eevee pueden representar el conjunto de salidas. Utilizando la piedra, la amistad, el horario o la condición correcta, es posible obtener cada una de sus evoluciones. Ninguna de las formas finales queda fuera de las posibilidades.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué significa que la transformación llegue a todos lados?",
  
          respuesta:
            "Significa que para cada vector del espacio de llegada existe al menos un vector de entrada que se transforma en él."
        },
        {
          pregunta:
            "¿Puede ser sobreyectiva pero no inyectiva?",
  
          respuesta:
            "Sí. Todas las salidas podrían alcanzarse aunque varias entradas diferentes produzcan una misma salida."
        }
      ]
    },
  
    {
      id: 12,
  
      nombre: "Composición de Transformaciones",
  
      categoria: "Transformaciones lineales",
  
      imagen: "assets/composicion.webp",
  
      definicion:
        "La composición consiste en aplicar una transformación y, al resultado obtenido, aplicarle una segunda transformación. De esta manera se construye una transformación nueva a partir de otras.",
  
      analogia:
        "Riolu primero evoluciona a Lucario y después Lucario puede megaevolucionar. El resultado final se obtiene mediante dos transformaciones consecutivas. No se puede llegar a Mega Lucario sin pasar primero por Lucario, por lo que la secuencia es importante.",
  
      preguntas: [
        {
          pregunta:
            "¿Qué ocurre cuando aplicamos una transformación y luego otra?",
  
          respuesta:
            "La salida de la primera transformación se convierte en la entrada de la segunda. Ambas forman una transformación compuesta."
        },
        {
          pregunta:
            "¿Importa el orden?",
  
          respuesta:
            "Sí. En general, aplicar primero T y luego S puede producir un resultado diferente a aplicar primero S y luego T. La composición normalmente no es conmutativa."
        }
      ]
    }
  ];
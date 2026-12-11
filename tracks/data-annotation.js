// DataAnnotation coding qualification: reading code, best practices, edge cases and judging AI answers.
// All questions are original practice material.
addTrack({
  id: "data-annotation",
  title: "DataAnnotation: análisis de código",
  description: "Leer código, buenas prácticas, casos límite y justificar cuál de dos respuestas de IA es mejor.",
  size: 8,
  questions: [
    {
      id: "da-01",
      type: "mc",
      topic: "Buenas prácticas",
      prompt: 'Un usuario pide: "Escribe una función que devuelva True si todos los números de una lista son positivos." ¿Qué solución sigue mejor las buenas prácticas de programación?',
      code: `# Solución A
function all_positive(list nums)
    if nums[0] > 0
        if nums[1] > 0
            if nums[2] > 0
                return true
    return false

# Solución B
function is_positive(number n)
    return n > 0

function all_positive(list nums)
    for n in nums:
        if is_positive(n) == false
            return false
    return true

# Solución C
function all_positive(list nums)
    first = nums[0] > 0
    second = nums[1] > 0
    third = nums[2] > 0
    if first and second and third
        return true
    return false`,
      options: ["Solución A", "Solución B", "Solución C", "Las tres son igual de buenas"],
      answer: 1,
      explanation: "B funciona con listas de cualquier tamaño, no repite código y separa la comprobación en una función pequeña y reutilizable. A y C fijan los índices 0, 1 y 2: fallan si la lista tiene otro tamaño y repiten la misma lógica.",
    },
    {
      id: "da-02",
      type: "mc",
      topic: "Leer código",
      prompt: '¿Qué devuelve mystery("banana")?',
      code: `def mystery(s):
    result = ""
    for ch in s:
        if ch not in result:
            result += ch
    return result`,
      options: ['"banana"', '"ban"', '"bn"', '"ananab"'],
      answer: 1,
      explanation: "Añade cada letra solo la primera vez que aparece: b, a, n.",
    },
    {
      id: "da-03",
      type: "mc",
      topic: "Encontrar errores",
      prompt: "¿Cuál es el problema principal de esta función?",
      code: `def average(nums):
    total = 0
    for i in range(1, len(nums)):
        total += nums[i]
    return total / len(nums)`,
      options: [
        "Debería usar // en vez de /",
        "Se salta el primer elemento",
        "Falla con un solo elemento",
        "No tiene ningún problema",
      ],
      answer: 1,
      explanation: "range(1, len(nums)) empieza en 1, así que ignora nums[0] (error off-by-one). Debería ser range(len(nums)), o simplemente sum(nums).",
    },
    {
      id: "da-04",
      type: "mc",
      topic: "Casos límite",
      prompt: "Con average ya corregida (suma todos los elementos y divide entre len(nums)), ¿qué pasa con average([])?",
      options: ["Devuelve 0", "Devuelve None", "Lanza ZeroDivisionError", "Devuelve una lista vacía"],
      answer: 2,
      explanation: "len([]) es 0, así que divide entre cero. Una buena versión revisa if not nums: antes de dividir.",
    },
    {
      id: "da-05",
      type: "mc",
      topic: "Trampas de Python",
      prompt: "¿Qué se imprime?",
      code: `def add_item(item, bag=[]):
    bag.append(item)
    return bag

add_item("a")
print(add_item("b"))`,
      options: ["['b']", "['a', 'b']", "['a']", "Un error"],
      answer: 1,
      explanation: "La lista por defecto se crea una sola vez y se comparte entre llamadas. La forma correcta es bag=None y crear la lista dentro.",
    },
    {
      id: "da-06",
      type: "mc",
      topic: "Eficiencia",
      prompt: "Las dos funciones dicen si una lista tiene elementos repetidos. ¿Qué afirmación es correcta?",
      code: `def has_dup_a(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False

def has_dup_b(nums):
    return len(set(nums)) != len(nums)`,
      options: [
        "A es O(n²) y B es O(n)",
        "Las dos son O(n)",
        "A es O(n) y B es O(n²)",
        "B da resultados distintos a A",
      ],
      answer: 0,
      explanation: "A compara cada par con dos bucles anidados: O(n²). B construye un set una vez: O(n) en promedio. Las dos dan el mismo resultado con números.",
    },
    {
      id: "da-07",
      type: "mc",
      topic: "Seguir instrucciones",
      prompt: 'El usuario pide: "Devuelve la lista ordenada de mayor a menor sin modificar la lista original." ¿Qué problema tiene esta respuesta?',
      code: `def sort_desc(nums):
    nums.sort(reverse=True)
    return nums`,
      options: [
        "Ordena de menor a mayor",
        "Modifica la lista original",
        "No funciona con negativos",
        "No tiene ningún problema",
      ],
      answer: 1,
      explanation: "list.sort() ordena en el sitio, así que cambia la lista del usuario. Lo correcto es return sorted(nums, reverse=True), que crea una lista nueva.",
    },
    {
      id: "da-08",
      type: "mc",
      topic: "Leer código",
      prompt: "¿Qué valor tiene result?",
      code: `result = [x * 2 for x in range(5) if x % 2 == 0]`,
      options: ["[0, 4, 8]", "[2, 6]", "[0, 2, 4]", "[0, 4, 8, 12]"],
      answer: 0,
      explanation: "range(5) da 0..4. Los pares son 0, 2 y 4, y al multiplicarlos por 2 quedan 0, 4 y 8.",
    },
    {
      id: "da-09",
      type: "mc",
      topic: "Verificar hechos",
      prompt: "Una respuesta de IA sobre Python hace cuatro afirmaciones. ¿Cuál es falsa?",
      options: [
        "Los diccionarios guardan el orden de inserción (3.7+)",
        "Las tuplas se pueden modificar después de crearlas",
        "Un set no guarda elementos repetidos",
        "Los strings son inmutables",
      ],
      answer: 1,
      explanation: "Las tuplas son inmutables: no se pueden cambiar después de crearlas. Las otras tres afirmaciones son correctas.",
    },
    {
      id: "da-10",
      type: "mc",
      topic: "Legibilidad",
      prompt: "¿Qué cambio mejora más la legibilidad de esta función?",
      code: `def f(l):
    return [i for i in l if i % 2 == 0]`,
      options: [
        "Usar nombres que digan qué hace",
        "Cambiarla a un bucle while",
        "Escribirla en una sola letra",
        "Quitar la comprensión de lista",
      ],
      answer: 0,
      explanation: "f, l e i no dicen nada. Algo como def even_numbers(numbers): return [n for n in numbers if n % 2 == 0] se entiende sin comentarios. La comprensión de lista ya es clara.",
    },
    {
      id: "da-11",
      type: "open",
      topic: "Justificar",
      prompt: 'Dos respuestas de IA resuelven "invierte un string en Python sin usar slicing". La respuesta X usa un bucle for. La respuesta Y usa s[::-1] y además explica muy bien el código. ¿Cuál es mejor y por qué? Escribe 2–3 frases con evidencia concreta.',
      modelAnswer: "X es mejor. El usuario pidió explícitamente no usar slicing, e Y usa s[::-1], que es slicing, así que no sigue la instrucción aunque explique mejor. Seguir las instrucciones pesa más que la claridad. Un punto justo a favor de Y: su explicación es más clara.",
    },
    {
      id: "da-12",
      type: "open",
      topic: "Justificar",
      prompt: 'El usuario pide "cuenta las vocales de un texto". La respuesta de IA es la de abajo. Califícala y explica en 2–3 frases qué está bien y qué falta.',
      code: `def count_vowels(text):
    return sum(1 for ch in text if ch in "aeiou")`,
      modelAnswer: 'Es corta, legible y correcta con minúsculas, pero ignora las mayúsculas: count_vowels("HOLA") devuelve 0 en vez de 2. Se arregla recorriendo text.lower(). Tampoco cuenta vocales con tilde (á, é…), algo a mencionar si el texto puede estar en español.',
    },
  ],
});

import type { Challenge, MathTopic } from "@/types/game";

type TopicConfig = {
  topic: MathTopic;
  label: string;
  description: string;
  points: number;
};

export const challengeTopicOptions: TopicConfig[] = [
  {
    topic: "counting",
    label: "Contar",
    description: "Conteo de 1 en 1, 2 en 2 y 3 en 3.",
    points: 5,
  },
  {
    topic: "addition-1-digit",
    label: "Sumas con 1 digito",
    description: "Dos numeros de un digito.",
    points: 10,
  },
  {
    topic: "addition-1-and-2-digits",
    label: "Sumas con 1 y 2 digitos",
    description: "Un numero de un digito mas uno de dos digitos.",
    points: 15,
  },
  {
    topic: "addition-2-digits",
    label: "Sumas con 2 digitos",
    description: "Dos numeros de dos digitos.",
    points: 20,
  },
  {
    topic: "addition-3-digits",
    label: "Sumas con 3 digitos",
    description: "Dos numeros de tres digitos.",
    points: 30,
  },
  {
    topic: "subtraction-1-digit",
    label: "Restas con 1 digito",
    description: "Restas pequenas sin negativos.",
    points: 10,
  },
  {
    topic: "subtraction-2-digits",
    label: "Restas con 2 digitos",
    description: "Dos numeros de dos digitos.",
    points: 20,
  },
  {
    topic: "subtraction-3-digits",
    label: "Restas con 3 digitos",
    description: "Dos numeros de tres digitos.",
    points: 30,
  },
  {
    topic: "subtraction-1-and-2-digits",
    label: "Restas entre 1 y 2 digitos",
    description: "Un numero de dos digitos menos uno de un digito.",
    points: 15,
  },
  {
    topic: "multiplication-basic",
    label: "Multiplicaciones basicas",
    description: "Factores de un solo digito.",
    points: 20,
  },
  {
    topic: "multiplication-1-and-2-digits",
    label: "Multiplicaciones de 1 y 2 digitos",
    description: "Un factor de dos digitos por uno de un digito.",
    points: 30,
  },
  {
    topic: "division-basic",
    label: "Divisiones basicas",
    description: "Divisiones exactas apoyadas en multiplicacion.",
    points: 20,
  },
];

export const defaultChallengeTopics = challengeTopicOptions.map((option) => option.topic);

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const topicConfigFor = (topic: MathTopic) =>
  challengeTopicOptions.find((option) => option.topic === topic) ?? challengeTopicOptions[0];

const createChallenge = (
  topic: MathTopic,
  data: Omit<Challenge, "id" | "topic" | "points">,
): Challenge => {
  const config = topicConfigFor(topic);

  return {
    id: `${topic}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    topic,
    points: config.points,
    ...data,
  };
};

export function generateChallenge(turn: number, selectedTopics: MathTopic[]): Challenge {
  const availableTopics = selectedTopics.length > 0 ? selectedTopics : defaultChallengeTopics;
  const topic = availableTopics[(turn - 1) % availableTopics.length];

  switch (topic) {
    case "counting": {
      const step = randomInt(1, 3);
      const start = randomInt(1, 8);
      const answer = start + step * 4;
      return createChallenge(topic, {
        prompt: `Cuenta de ${step} en ${step}: ${start}, ${start + step}, ${start + step * 2}, ${start + step * 3}, ...`,
        toolFocus: "cuisenaire",
        toolInstruction: `Usa tus regletas para construir saltos iguales de ${step} y descubrir el quinto numero.`,
        answer,
        hint: "Pon regletas iguales una despues de otra y cuenta el total al final.",
      });
    }
    case "addition-1-digit": {
      const a = randomInt(2, 9);
      const b = randomInt(1, 9);
      return createChallenge(topic, {
        prompt: `Cuanto es ${a} + ${b}?`,
        toolFocus: "cuisenaire",
        toolInstruction: `Forma una barra de ${a} y otra de ${b} con regletas. Juntalas y mide la longitud total.`,
        answer: a + b,
        hint: "La respuesta es la longitud completa de las dos regletas juntas.",
      });
    }
    case "addition-1-and-2-digits": {
      const a = randomInt(11, 89);
      const b = randomInt(2, 9);
      return createChallenge(topic, {
        prompt: `Conquista resolviendo ${a} + ${b}.`,
        toolFocus: "cuisenaire",
        toolInstruction: "Construye el numero grande con decenas y unidades, agrega la regleta del numero pequeno y cuenta el total.",
        answer: a + b,
        hint: "Suma primero las unidades y luego revisa si formaste una decena nueva.",
      });
    }
    case "addition-2-digits": {
      const a = randomInt(12, 89);
      const b = randomInt(11, 89);
      return createChallenge(topic, {
        prompt: `Conquista resolviendo ${a} + ${b}.`,
        toolFocus: "cuisenaire",
        toolInstruction: "Construye decenas y unidades con regletas. Junta, reagrupa si puedes, y cuenta el total.",
        answer: a + b,
        hint: "Primero suma decenas, luego unidades.",
      });
    }
    case "addition-3-digits": {
      const a = randomInt(101, 499);
      const b = randomInt(101, 499);
      return createChallenge(topic, {
        prompt: `Suma para expandir tu imperio: ${a} + ${b}.`,
        toolFocus: "cuisenaire",
        toolInstruction: "Representa centenas, decenas y unidades en grupos. Suma por partes y reagrupa.",
        answer: a + b,
        hint: "Trabaja por columnas: unidades, decenas y centenas.",
      });
    }
    case "subtraction-1-digit": {
      const a = randomInt(5, 9);
      const b = randomInt(1, a - 1);
      return createChallenge(topic, {
        prompt: `Cuanto queda si haces ${a} - ${b}?`,
        toolFocus: "cuisenaire",
        toolInstruction: `Construye ${a} con regletas, retira una longitud de ${b}, y observa lo que queda.`,
        answer: a - b,
        hint: "La parte que no fue cubierta es la respuesta.",
      });
    }
    case "subtraction-2-digits": {
      const a = randomInt(31, 99);
      const b = randomInt(11, a - 1);
      return createChallenge(topic, {
        prompt: `Defiende tu imperio resolviendo ${a} - ${b}.`,
        toolFocus: "cuisenaire",
        toolInstruction: "Representa el numero mayor con decenas y unidades, cubre lo que vas a quitar y cuenta el resto.",
        answer: a - b,
        hint: "Si faltan unidades, cambia una decena por diez unidades.",
      });
    }
    case "subtraction-3-digits": {
      const a = randomInt(250, 999);
      const b = randomInt(101, a - 1);
      return createChallenge(topic, {
        prompt: `Resuelve la resta de frontera: ${a} - ${b}.`,
        toolFocus: "cuisenaire",
        toolInstruction: "Separa centenas, decenas y unidades. Quita por grupos y reagrupa cuando sea necesario.",
        answer: a - b,
        hint: "Haz la resta por columnas, empezando por unidades.",
      });
    }
    case "subtraction-1-and-2-digits": {
      const a = randomInt(12, 99);
      const b = randomInt(2, 9);
      return createChallenge(topic, {
        prompt: `Resuelve ${a} - ${b}.`,
        toolFocus: "cuisenaire",
        toolInstruction: "Construye el numero de dos digitos, quita la regleta pequena y cuenta lo que queda.",
        answer: a - b,
        hint: "Si las unidades no alcanzan, cambia una decena por unidades.",
      });
    }
    case "multiplication-basic": {
      const a = randomInt(2, 9);
      const b = randomInt(2, 9);
      return createChallenge(topic, {
        prompt: `Usa el tablero para resolver ${a} x ${b}.`,
        toolFocus: "multiplication-board",
        toolInstruction: `En tu Multiplication Board, marca ${a} filas y ${b} columnas. Cuenta todos los puntos marcados.`,
        answer: a * b,
        hint: "Cada cruce marcado cuenta como una unidad.",
      });
    }
    case "multiplication-1-and-2-digits": {
      const a = randomInt(11, 19);
      const b = randomInt(2, 9);
      return createChallenge(topic, {
        prompt: `Expande tu frontera resolviendo ${a} x ${b}.`,
        toolFocus: "multiplication-board",
        toolInstruction: `Usa el Multiplication Board para separar ${a} como 10 + ${a - 10}. Calcula ambas partes y suma.`,
        answer: a * b,
        hint: "Multiplica 10 por el otro numero y luego la parte restante.",
      });
    }
    case "division-basic":
    default: {
      const divisor = randomInt(2, 9);
      const answer = randomInt(2, 9);
      const dividend = divisor * answer;
      return createChallenge(topic, {
        prompt: `Reparte ${dividend} en ${divisor} grupos iguales. Cuantos quedan en cada grupo?`,
        toolFocus: "multiplication-board",
        toolInstruction: `Usa el Multiplication Board para encontrar que numero multiplicado por ${divisor} produce ${dividend}.`,
        answer,
        hint: "Busca la fila o columna donde aparezca el total.",
      });
    }
  }
}

export function isCorrectAnswer(challenge: Challenge, rawAnswer: string) {
  const normalized = rawAnswer.trim();

  if (typeof challenge.answer === "number") {
    return Number(normalized) === challenge.answer;
  }

  return normalized === challenge.answer;
}

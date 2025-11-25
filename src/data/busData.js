// Dados de exemplo de rotas de ônibus
export const busRoutes = [
  {
    id: '1',
    number: '431',
    name: 'Palhoça/Biguaçu',
    stops: [
      {
        id: '1',
        name: 'Terminal Central',
        arrivalTimes: ['06:00', '06:30', '07:00', '07:30', '08:00', '08:30'],
      },
      {
        id: '2',
        name: 'Av. Principal',
        arrivalTimes: ['06:10', '06:40', '07:10', '07:40', '08:10', '08:40'],
      },
      {
        id: '3',
        name: 'Palhoça Centro',
        arrivalTimes: ['06:25', '06:55', '07:25', '07:55', '08:25', '08:55'],
      },
      {
        id: '4',
        name: 'Biguaçu Terminal',
        arrivalTimes: ['06:45', '07:15', '07:45', '08:15', '08:45', '09:15'],
      },
    ],
    frequency: 30, // minutos
    operatingHours: {
      start: '05:30',
      end: '23:00',
    },
  },
  {
    id: '2',
    number: '666',
    name: 'São Sebastião',
    stops: [
      {
        id: '1',
        name: 'Terminal Central',
        arrivalTimes: ['06:15', '06:45', '07:15', '07:45', '08:15', '08:45'],
      },
      {
        id: '2',
        name: 'Rua das Flores',
        arrivalTimes: ['06:25', '06:55', '07:25', '07:55', '08:25', '08:55'],
      },
      {
        id: '3',
        name: 'São Sebastião Centro',
        arrivalTimes: ['06:40', '07:10', '07:40', '08:10', '08:40', '09:10'],
      },
    ],
    frequency: 30, // minutos
    operatingHours: {
      start: '05:45',
      end: '22:30',
    },
  },
  {
    id: '3',
    number: '101',
    name: 'Centro/Praia',
    stops: [
      {
        id: '1',
        name: 'Terminal Centro',
        arrivalTimes: ['06:00', '06:20', '06:40', '07:00', '07:20', '07:40'],
      },
      {
        id: '2',
        name: 'Shopping',
        arrivalTimes: ['06:10', '06:30', '06:50', '07:10', '07:30', '07:50'],
      },
      {
        id: '3',
        name: 'Praia Central',
        arrivalTimes: ['06:30', '06:50', '07:10', '07:30', '07:50', '08:10'],
      },
    ],
    frequency: 20, // minutos
    operatingHours: {
      start: '05:00',
      end: '23:30',
    },
  },
  {
    id: '4',
    number: '202',
    name: 'Universidade',
    stops: [
      {
        id: '1',
        name: 'Terminal Rodoviário',
        arrivalTimes: ['06:30', '07:00', '07:30', '08:00', '08:30', '09:00'],
      },
      {
        id: '2',
        name: 'Hospital Regional',
        arrivalTimes: ['06:40', '07:10', '07:40', '08:10', '08:40', '09:10'],
      },
      {
        id: '3',
        name: 'Campus Universitário',
        arrivalTimes: ['06:55', '07:25', '07:55', '08:25', '08:55', '09:25'],
      },
    ],
    frequency: 30, // minutos
    operatingHours: {
      start: '06:00',
      end: '22:00',
    },
  },
];

// Função para calcular próximo horário de chegada
export const getNextArrival = (route, stopId) => {
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}`;

  const stop = route.stops.find((s) => s.id === stopId);
  if (!stop) return null;

  // Encontra o próximo horário
  for (let time of stop.arrivalTimes) {
    if (time > currentTime) {
      return time;
    }
  }

  // Se não houver mais horários hoje, retorna o primeiro de amanhã
  return stop.arrivalTimes[0];
};

// Função para calcular tempo até próxima chegada em minutos
export const getMinutesUntilArrival = (arrivalTime) => {
  const now = new Date();
  const [hours, minutes] = arrivalTime.split(':').map(Number);
  
  const arrival = new Date();
  arrival.setHours(hours, minutes, 0, 0);

  if (arrival < now) {
    arrival.setDate(arrival.getDate() + 1);
  }

  const diffMs = arrival - now;
  const diffMins = Math.floor(diffMs / 60000);

  return diffMins;
};

// Função para obter todas as rotas que passam por um ponto específico
export const getRoutesByStop = (stopName) => {
  return busRoutes.filter((route) =>
    route.stops.some((stop) => 
      stop.name.toLowerCase().includes(stopName.toLowerCase())
    )
  );
};

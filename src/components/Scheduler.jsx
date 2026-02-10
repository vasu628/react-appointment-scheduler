import "../styles/Scheduler.css";

const providers = [
  {
    name: "JONES",
    count: 23,
    appointments: [
      { name: "VONDERHEIDE, RON", time: 7.0, color: "purple" },
      { name: "ABBOTT, BRIAN", time: 7.1, color: "blue" },
      { name: "BILLINGSLEY, LUKE", time: 7.2, color: "green" },
      { name: "JAFFER, VICKIE", time: 7.3, color: "orange" },
      { name: "EASTON, JIM", time: 7.4, color: "yellow" },
      { name: "ADHALLAH, MATTHEW", time: 7.5, color: "purple" },

      { name: "BRADFORD, JIM", time: 8.0, color: "pink" },
      { name: "ADAMS, MARIE J", time: 8.1, color: "blue" },
      { name: "CAMPBELL, LISA C", time: 8.2, color: "orange" },
      { name: "HANSBERRY, BETTY", time: 8.3, color: "purple" },
      { name: "ROBINSON, TRACIE", time: 8.4, color: "pink" },
      { name: "HUGHES, JIM", time: 8.5, color: "red" },
      { name: "STOLFUS, LINDSAY", time: 8.6, color: "green" },
      { name: "JONES, BOB", time: 8.7, color: "yellow" },
      { name: "JERMAIN, HELEN", time: 8.8, color: "lavender" },
      { name: "JOLLEY, MEGAN", time: 8.9, color: "purple" },

      { name: "JOHNSON, JIM", time: 9.0, color: "yellow" },
      { name: "BIANCHI, BRENDA", time: 9.1, color: "yellow" },
      { name: "JONES, ABERNATHY A", time: 9.2, color: "green" },
      { name: "VERSCHAVE, MARY", time: 9.3, color: "purple" },
      { name: "CARLSON, JODIE", time: 9.4, color: "pink" },
      { name: "MARTIN, JACK H", time: 9.5, color: "yellow" },
      { name: "VONDERHEIDE, RON", time: 9.6, color: "blue" },
    ],
  },

  {
    name: "MILLER EAST",
    count: 19,
    appointments: [
      { name: "DURANT, OLIVIA", time: 8.0, color: "pink" },
      { name: "ELMORABI, SAMUEL", time: 8.2, color: "blue" },
      { name: "VASQUEZ, GINGER", time: 8.4, color: "purple" },
      { name: "CHEVALIER, LAURA", time: 9.0, color: "orange" },
      { name: "TIERNAN, CELINA", time: 9.2, color: "lavender" },
      { name: "PUGLISI, MEGAN", time: 10.0, color: "green" },
      { name: "GUADIANA, JANAE", time: 10.2, color: "yellow" },
      { name: "AAGARD, JOHN", time: 10.4, color: "blue" },
    ],
  },

  {
    name: "RICHEY",
    count: 21,
    appointments: [
      { name: "MOORE, LISA", time: 8.0, color: "purple" },
      { name: "FERNANDEZ, BRIAN", time: 8.2, color: "orange" },
      { name: "EHRMAN, BECKY", time: 8.4, color: "pink" },
      { name: "INGRAM, BRIAN", time: 9.0, color: "red" },
      { name: "GARDNER, DIANE", time: 9.2, color: "yellow" },
      { name: "GEDDES, BRIAN", time: 9.4, color: "orange" },
      { name: "LONG, KRISTI", time: 9.6, color: "purple" },
      { name: "PATTERSON, NINA", time: 10.0, color: "green" },
    ],
  },

  {
    name: "TRACEY",
    count: 9,
    appointments: [
      { name: "HOLLAND, TERRI", time: 8.0, color: "purple" },
      { name: "NULL, CLARA", time: 8.2, color: "pink" },
      { name: "PACA, GINA", time: 8.4, color: "green" },
      { name: "SCHNEIDER, ALICIA", time: 8.6, color: "purple" },
      { name: "ADHALLAH, MATTHEW", time: 9.0, color: "purple" },
      { name: "EMERY, TIFFANY", time: 9.2, color: "green" },
      { name: "MEYERS, MICHELLE C", time: 9.4, color: "purple" },
      { name: "RHOADS, JUDITH ANN", time: 9.6, color: "blue" },
      { name: "OTHIC, MONIKA", time: 9.8, color: "purple" },
    ],
  },

  {
    name: "NURSE EAST",
    count: 19,
    appointments: [
      { name: "LUNDY, JULIE", time: 7.5, color: "blue" },
      { name: "HARRIS, KATHY", time: 7.7, color: "purple" },
      { name: "GEDDES, BRIAN", time: 7.9, color: "pink" },
      { name: "ESQUIVEL, HEIDI", time: 8.1, color: "green" },
      { name: "DETWILER, KIM", time: 8.3, color: "orange" },
      { name: "WHITE, MICHELLE A", time: 8.5, color: "yellow" },
      { name: "STOLFUS, LINDSAY", time: 8.7, color: "purple" },
      { name: "PACA, MOBASHA", time: 8.9, color: "pink" },
    ],
  },
];

const START_HOUR = 7;
const END_HOUR = 17;

const ROW_HEIGHT = 25;

export default function Scheduler() {
  return (
    <div className="scheduler-root">
      <div className="time-column">
        {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
          <div key={i} className="time-slot">
            {START_HOUR + i}
          </div>
        ))}
      </div>

      <div className="provider-wrapper">
        {providers.map((provider, i) => (
          <div key={i} className="provider-column">
            <div className="provider-header">
              <span>{provider.name}</span>
              <span className="count">{provider.count}</span>
            </div>

            <div className="provider-body">
              {[...provider.appointments]
                .sort((a, b) => a.time - b.time)
                .map((appt, index) => (
                  <div
                    key={`${appt.name}-${index}`}
                    className={`appointment ${appt.color}`}
                    style={{
                      top: index * ROW_HEIGHT,
                    }}
                  >
                    {appt.name}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

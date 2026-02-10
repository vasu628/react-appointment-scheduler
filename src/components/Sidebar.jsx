import { ChevronDown } from "lucide-react";
import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <div className="patient-sidebar">
      <Section title="Coming Up">
        <Patient
          name="BRADFORD, JIM"
          duration="20 min"
          type="PT RE-EVAL"
          time="12:00 PM"
          color="peach"
        />
        <Patient
          name="ADAMS, MARIE J"
          duration="10 min"
          type="IMMUNIZATIONS ONLY"
          time="12:15 PM"
          color="blue"
        />
        <Patient
          name="CAMPBELL, LISA C"
          duration="15 min"
          type="WCC - 24 MOS"
          time="1:30 PM"
          color="orange"
        />
        <Patient
          name="HANSBERRY, BETTY"
          duration="30 min"
          type="CONSULTATION"
          time="1:45 PM"
          color="purple"
        />
        <Patient
          name="ROBINSON, TRACIE"
          duration="30 min"
          type="MENTAL HEALTH EVAL"
          time="2:15 PM"
          color="pink"
        />
        <Patient
          name="HUGHES, JIM"
          duration="30 min"
          type="TELEMEDICINE"
          time="2:30 PM"
          color="red"
        />
        <Patient
          name="STOLFUS, LINDSAY"
          duration="15 min"
          type="TEST RESULTS"
          time="3:00 PM"
          color="green"
        />
        <Patient
          name="JONES, BOB"
          duration="15 min"
          type="FOLLOW UP"
          time="3:15 PM"
          color="yellow"
        />
        <Patient
          name="JERMAIN, HELEN"
          duration="30 min"
          type="PEDIATRIC VISIT"
          time="3:30 PM"
          color="lavender"
        />
        <Patient
          name="JOLLEY, MEGAN"
          duration="30 min"
          type="CONSULTATION"
          time="3:45 PM"
          color="purple"
        />

        <div className="more">+ More</div>
      </Section>

      {/* In Office */}
      <Section title="In Office">
        <Patient
          name="BIANCHI, BRENDA"
          duration="15 min"
          type="FOLLOW UP"
          time="8:00 AM"
          color="green"
        />
        <Patient
          name="JONES, ABERNATHY A"
          duration="30 min"
          type="NP - NEW PATIENT"
          time="8:15 AM"
          color="lightgreen"
        />
      </Section>
    </div>
  );
}

/* -------- Components -------- */

function Section({ title, children }) {
  return (
    <>
      <div className="section-header">
        <ChevronDown size={14} />
        <span>{title}</span>
      </div>
      {children}
    </>
  );
}

function Patient({ name, duration, type, time, color }) {
  return (
    <div className={`patient-row ${color}`}>
      <div className="left">
        <div className="name">{name}</div>
        <div className="type">{type}</div>
      </div>

      <div className="right">
        <div className="duration">{duration}</div>
        <div className="time">{time}</div>
      </div>
    </div>
  );
}

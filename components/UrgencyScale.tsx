const steps = [
  { cls: 'u-red', title: '112 – teraz', text: 'Stan zagrożenia życia' },
  { cls: 'u-orange', title: 'Dziś', text: 'SOR lub nocna i świąteczna opieka' },
  { cls: 'u-yellow', title: 'W kilka dni', text: 'Lekarz rodzinny (POZ)' },
  { cls: 'u-green', title: 'Dom', text: 'Obserwuj i wiedz, kiedy wrócić' },
];

export default function UrgencyScale() {
  return (
    <div className="urgency-scale">
      {steps.map((s) => (
        <div key={s.cls} className={`urgency-step ${s.cls}`}>
          <strong>{s.title}</strong>
          <span>{s.text}</span>
        </div>
      ))}
    </div>
  );
}

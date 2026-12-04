const BUILD = [
  { id: "websites", title: "Websites", text: "So people can find you, trust you and get in touch.", list: ["Business and brand websites", "Online shops", "Booking and enquiry pages", "Pages your team can edit"] },
  { id: "apps", title: "Apps", text: "So your customers can come back in one tap.", list: ["iPhone and Android apps", "Orders, bookings and payments", "Reminders and notifications", "A dashboard for your team"] },
] as const;

/** The whole offer in two words, each as large as it can be. */
export default function Services() {
  return (
    <div id="services" className="offer">
      {BUILD.map((b) => (
        <section key={b.id} aria-labelledby={`${b.id}-title`}>
          <h2 id={`${b.id}-title`}>{b.title}</h2>
          <div>
            <p>{b.text}</p>
            <ul>
              {b.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
